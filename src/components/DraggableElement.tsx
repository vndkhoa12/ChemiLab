import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { PlacedChemical } from '../types';

interface DraggableElementProps {
  id: string; // The instanceId
  containerId: string;
  x: number;
  y: number;
  data: PlacedChemical;
  children: React.ReactNode;
}

export const DraggableElement: React.FC<DraggableElementProps> = ({ 
  id, 
  containerId, 
  x, 
  y, 
  data,
  children 
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: id,
    data: { 
      type: 'element_in_container', 
      containerId,
      elementId: id,
      data: data
    },
  });

  const style: React.CSSProperties = {
    position: 'absolute',
    left: x,
    top: y,
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 100 : 10,
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none'
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes}
      // We manually compose the listener to ensure stopPropagation works 
      // without breaking dnd-kit's internal start logic.
      onPointerDown={(e) => {
        e.stopPropagation();
        listeners?.onPointerDown?.(e);
      }}
      // Spread other listeners (like onKeyDown) if any
      onKeyDown={(e) => listeners?.onKeyDown?.(e)}
    >
      {children}
    </div>
  );
};