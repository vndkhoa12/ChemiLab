import React, { useRef, useState } from 'react';
import { ReactionContainer as IReactionContainer, PlacedChemical } from '../types';
import { ElementChip } from './ElementChip';
import { DraggableElement } from './DraggableElement';
import { Flame, Snowflake, FlaskRound, Microscope, X, Beaker } from 'lucide-react';
import { Resizable } from 're-resizable';
import { useDraggable, useDroppable } from '@dnd-kit/core';

interface ReactionContainerProps {
  container: IReactionContainer;
  onUpdate: (updated: IReactionContainer) => void;
  onRemove: (id: string) => void;
  onAnalyze: (container: IReactionContainer) => void;
}

const CATALYST_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'Pt', label: 'Platinum' },
  { value: 'Fe', label: 'Iron' },
  { value: 'MnO2', label: 'MnO₂' },
  { value: 'V2O5', label: 'V₂O₅' },
  { value: 'H2SO4', label: 'Sulfuric Acid' },
  { value: 'Light', label: 'UV Light' },
];

export const ReactionContainer: React.FC<ReactionContainerProps> = ({
  container,
  onUpdate,
  onRemove,
  onAnalyze,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Store initial dimensions/position at the start of a resize
  const resizeStartRef = useRef<{ width: number; height: number; x: number; y: number } | null>(null);

  // dnd-kit draggable setup (For the BOX itself)
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: container.id,
    data: { type: 'container', ...container },
  });

  // dnd-kit droppable setup (For dropping chemicals INTO the box)
  const { setNodeRef: setDroppableNodeRef } = useDroppable({
    id: container.id,
    data: { type: 'container', container }
  });

  const toggleCondition = (type: 'heat' | 'cool') => {
    onUpdate({
      ...container,
      conditions: {
        ...container.conditions,
        [type]: !container.conditions[type],
        ...(type === 'heat' ? { cool: false } : { heat: false }),
      }
    });
  };

  const updateCatalyst = (value: string) => {
    onUpdate({
      ...container,
      conditions: {
        ...container.conditions,
        catalyst: value === '' ? null : value,
      }
    });
  };

  const toggleConcentration = (chemInstanceId: string) => {
    const updatedContents = container.contents.map(c => {
      if (c.instanceId === chemInstanceId && c.canConcentrate) {
        return { ...c, isConcentrated: !c.isConcentrated };
      }
      return c;
    });
    onUpdate({ ...container, contents: updatedContents });
  };
  
  const handleDeleteChemical = (chemInstanceId: string) => {
    const updatedContents = container.contents.filter(c => c.instanceId !== chemInstanceId);
    onUpdate({ ...container, contents: updatedContents });
  };

  // Box positioning style
  const style: React.CSSProperties = {
    position: 'absolute',
    left: container.x + (transform?.x ?? 0),
    top: container.y + (transform?.y ?? 0),
    zIndex: isDragging ? 50 : 10,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex flex-col"
      // Prevent Canvas interactions
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <Resizable
        size={{ width: container.width, height: container.height }}
        onResizeStart={() => {
          resizeStartRef.current = {
            width: container.width,
            height: container.height,
            x: container.x,
            y: container.y
          };
        }}
        onResize={(e, direction, ref, d) => {
          if (!resizeStartRef.current) return;
          
          const start = resizeStartRef.current;
          const newWidth = start.width + d.width;
          const newHeight = start.height + d.height;
          
          let newX = start.x;
          let newY = start.y;

          if (direction.includes('left')) {
            newX = start.x - d.width;
          }
          if (direction.includes('top')) {
            newY = start.y - d.height;
          }

          onUpdate({
            ...container,
            width: newWidth,
            height: newHeight,
            x: newX,
            y: newY,
          });
        }}
        minWidth={200}
        minHeight={150}
        enable={{ top:true, right:true, bottom:true, left:true, topRight:true, bottomRight:true, bottomLeft:true, topLeft:true }}
        className="flex flex-col"
      >
        <div
          ref={containerRef}
          className="w-full h-full bg-white/90 backdrop-blur-sm border-2 border-slate-300 rounded-lg shadow-lg flex flex-col overflow-hidden hover:border-blue-400 transition-colors"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          data-container-id={container.id}
        >
          {/* Header / Drag Handle */}
          <div
            className="h-9 bg-slate-100 border-b border-slate-200 flex items-center justify-between px-2 cursor-move select-none shrink-0"
            {...listeners}
            {...attributes}
            style={{ touchAction: 'none' }}
          >
            <span className="text-xs font-bold text-slate-600 truncate max-w-[80px] pointer-events-none">
              {container.name}
            </span>
            
            <div className="flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
              {/* Catalyst */}
              <div className="flex items-center gap-1 bg-white rounded border border-slate-200 px-1 py-0.5">
                 <Beaker size={10} className="text-slate-400" />
                 <select 
                   className="text-[10px] bg-transparent outline-none text-slate-600 w-16"
                   value={container.conditions.catalyst || ''}
                   onChange={(e) => updateCatalyst(e.target.value)}
                 >
                   {CATALYST_OPTIONS.map(opt => (
                     <option key={opt.value} value={opt.value}>{opt.label}</option>
                   ))}
                 </select>
              </div>
  
              {/* Conditions */}
              <div className="flex gap-0.5">
                <button
                  onClick={() => toggleCondition('heat')}
                  className={`p-1 rounded ${container.conditions.heat ? 'bg-orange-100 text-orange-600' : 'text-slate-400 hover:bg-slate-200'}`}
                  title="Apply Heat"
                >
                  <Flame size={14} />
                </button>
                <button
                  onClick={() => toggleCondition('cool')}
                  className={`p-1 rounded ${container.conditions.cool ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:bg-slate-200'}`}
                  title="Apply Cold"
                >
                  <Snowflake size={14} />
                </button>
              </div>
  
              <div className="h-3 w-[1px] bg-slate-300" />
  
              <button 
                onClick={() => onRemove(container.id)}
                className="text-slate-400 hover:text-red-500 p-0.5 rounded hover:bg-red-50"
              >
                <X size={14} />
              </button>
            </div>
          </div>
  
          {/* Analyze Bar */}
          <div className="h-6 bg-slate-50 border-b border-slate-100 flex items-center justify-end px-2 shrink-0">
             <button
              onClick={() => onAnalyze(container)}
              className="flex items-center gap-1 text-[10px] font-medium text-slate-500 hover:text-purple-600 transition-colors"
             >
               <Microscope size={12} /> Analyze Contents
             </button>
          </div>
  
          {/* Content Area - Droppable Zone */}
          <div 
            ref={setDroppableNodeRef}
            className="relative flex-grow bg-slate-50/50 overflow-hidden"
          >
            {container.contents.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                <FlaskRound size={48} className="text-slate-300" />
              </div>
            )}
            
            {container.contents.map((chem) => (
              <DraggableElement
                key={chem.instanceId}
                id={chem.instanceId}
                containerId={container.id}
                x={chem.x}
                y={chem.y}
                data={chem} // Passed data here
              >
                <ElementChip
                  data={chem}
                  isPlaced={true}
                  showName={true}
                  onDoubleClick={() => toggleConcentration(chem.instanceId)}
                  onDelete={() => handleDeleteChemical(chem.instanceId)}
                  enableHtml5Drag={false} 
                />
              </DraggableElement>
            ))}
          </div>
        </div>
      </Resizable>
    </div>
  );
};
