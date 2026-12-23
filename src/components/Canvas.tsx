import React, { useState, useRef } from 'react';
import { ReactionContainer as IReactionContainer, ToolMode, LogEntry } from '../types';
import { ReactionContainer } from './ReactionContainer';
import { generateId, doBoxesIntersect } from '../utils';
import { MousePointer2, Square, Eraser } from 'lucide-react';

interface CanvasProps {
  containers: IReactionContainer[];
  setContainers: React.Dispatch<React.SetStateAction<IReactionContainer[]>>;
  toolMode: ToolMode;
  setToolMode: (mode: ToolMode) => void;
  onAnalyze: (c: IReactionContainer) => void;
  addLog: (entry: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  onCanvasDrop: (x: number, y: number, data: any) => void;
  onClear: () => void;
}

export const Canvas: React.FC<CanvasProps> = ({
  containers,
  setContainers,
  toolMode,
  setToolMode,
  onAnalyze,
  addLog,
  onCanvasDrop,
  onClear
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  
  // Interaction State
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [currentMouse, setCurrentMouse] = useState<{ x: number; y: number } | null>(null);
  
  // --- Handlers ---

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Left click only

    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (toolMode === 'draw') {
      setIsDrawing(true);
      setDrawStart({ x, y });
      setCurrentMouse({ x, y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Update Draw Preview
    if (isDrawing) {
      setCurrentMouse({ x, y });
      return;
    }
  };

  const handleMouseUp = () => {
    if (isDrawing && drawStart && currentMouse) {
      // Finalize Drawing
      const width = Math.abs(currentMouse.x - drawStart.x);
      const height = Math.abs(currentMouse.y - drawStart.y);
      const x = Math.min(currentMouse.x, drawStart.x);
      const y = Math.min(currentMouse.y, drawStart.y);

      if (width > 50 && height > 50) {
        const newContainer: IReactionContainer = {
          id: generateId(),
          name: `Reaction Zone ${containers.length + 1}`,
          x, y, width, height,
          contents: [],
          conditions: { heat: false, cool: false, catalyst: null }
        };
        setContainers(prev => [...prev, newContainer]);
        addLog({ type: 'info', message: `Created ${newContainer.name}` });
      }
      
      setIsDrawing(false);
      setDrawStart(null);
      setCurrentMouse(null);
      setToolMode('select'); // Switch back to select after drawing
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    try {
      const jsonStr = e.dataTransfer.getData('application/json');
      if (!jsonStr) return;

      const data = JSON.parse(jsonStr);
      onCanvasDrop(x, y, data);
    } catch(err) {
      console.error("Drop Parse Error:", err);
    }
  };

  return (
    <div className="flex-grow h-full relative overflow-hidden bg-slate-50 dot-pattern select-none">
      {/* Floating Controls */}
      <div 
        className="absolute top-4 left-4 z-10 flex flex-col gap-2 bg-white shadow-lg rounded-lg p-2 border border-slate-200"
        onPointerDown={(e) => e.stopPropagation()} // Prevent event bubbling to canvas/dnd
      >
        <button
          onClick={() => setToolMode('select')}
          className={`p-2 rounded ${toolMode === 'select' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-100'}`}
          title="Select / Move"
        >
          <MousePointer2 size={20} />
        </button>
        <button
          onClick={() => setToolMode('draw')}
          className={`p-2 rounded ${toolMode === 'draw' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-100'}`}
          title="Draw Box"
        >
          <Square size={20} />
        </button>
        <div className="h-[1px] bg-slate-200 my-1" />
        <button
          onClick={onClear}
          className="p-2 rounded text-slate-500 hover:text-red-600 hover:bg-red-50"
          title="Clear Canvas"
        >
          <Eraser size={20} />
        </button>
      </div>

      {/* Main Canvas Area */}
      <div
        ref={canvasRef}
        className="w-full h-full relative cursor-crosshair"
        style={{ cursor: toolMode === 'select' ? 'default' : 'crosshair' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {containers.map(container => (
          <ReactionContainer
            key={container.id}
            container={container}
            onUpdate={(updated) => setContainers(prev => prev.map(c => c.id === updated.id ? updated : c))}
            onRemove={(id) => setContainers(prev => prev.filter(c => c.id !== id))}
            onAnalyze={onAnalyze}
          />
        ))}

        {/* Drawing Preview */}
        {isDrawing && drawStart && currentMouse && (
           <div
             className="absolute border-2 border-blue-500 bg-blue-100/20 pointer-events-none"
             style={{
                left: Math.min(drawStart.x, currentMouse.x),
                top: Math.min(drawStart.y, currentMouse.y),
                width: Math.abs(currentMouse.x - drawStart.x),
                height: Math.abs(currentMouse.y - drawStart.y),
             }}
           />
        )}
      </div>
    </div>
  );
};