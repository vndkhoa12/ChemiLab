import React from 'react';
import { Chemical, PlacedChemical } from '../types';
// ĐÃ XÓA: import { getContrastColor } from '../utils'; // Lỗi: Could not resolve "../utils"
import { X } from 'lucide-react';

interface ElementChipProps {
  data: Chemical | PlacedChemical;
  isPlaced?: boolean;
  onDragStart?: (e: React.DragEvent, data: Chemical | PlacedChemical) => void;
  onDoubleClick?: () => void;
  onDelete?: () => void;
  showName?: boolean;
  enableHtml5Drag?: boolean;
}

// --- ĐÃ THÊM: Hàm self-contained thay thế getContrastColor (vì file utils.ts bị thiếu) ---
// Hàm tính toán màu chữ tương phản với màu nền (Hex color)
const getContrastColor = (hexcolor: string) => {
  if (!hexcolor || hexcolor.length < 6) return '#000000'; 
  const r = parseInt(hexcolor.slice(1, 3), 16);
  const g = parseInt(hexcolor.slice(3, 5), 16);
  const b = parseInt(hexcolor.slice(5, 7), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return (yiq >= 128) ? '#000000' : '#ffffff';
};
// --------------------------------------------------------------------------------------


export const ElementChip: React.FC<ElementChipProps> = ({ 
  data, 
  isPlaced = false, 
  onDragStart,
  onDoubleClick,
  onDelete,
  showName,
  enableHtml5Drag = true
}) => {
  const isConc = (data as PlacedChemical).isConcentrated;
  
  // Calculate text color based on background (Sử dụng hàm tự định nghĩa)
  const textColor = getContrastColor(data.color);
  
  // Darken background slightly if concentrated
  const bgColor = isConc ? data.color : data.color;
  
  // Determine if we should show the name.
  // Priority: prop > default logic (Sidebar=Yes, Canvas/Placed=No)
  const shouldShowName = showName !== undefined ? showName : !isPlaced;

  const handleDragStart = (e: React.DragEvent) => {
    if (!enableHtml5Drag) return;

    e.dataTransfer.effectAllowed = isPlaced ? "move" : "copy";
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: isPlaced ? 'PLACED_CHEMICAL' : 'NEW_CHEMICAL',
      data: data
    }));

    if (onDragStart) {
      onDragStart(e, data);
    }
  };

  return (
    <div
      draggable={enableHtml5Drag}
      onDragStart={handleDragStart}
      onDoubleClick={onDoubleClick}
      title={`${data.symbol} - ${data.name}`} // Tooltip for full details
      className={`
        relative flex flex-col items-center justify-center group
        rounded-lg shadow-sm cursor-grab active:cursor-grabbing select-none 
        transition-transform hover:scale-105 border border-slate-200
        ${isPlaced ? 'w-14 h-14 p-1' : 'w-20 h-20 p-1'} 
      `}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        filter: isConc ? 'brightness(0.85)' : 'none',
        // Đảm bảo font được kế thừa từ index.html
        fontFamily: 'Inter, sans-serif'
      }}
    >
      {isConc && (
        <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold px-1 py-0.5 rounded-full shadow-sm z-10">
          conc
        </span>
      )}

      {/* Delete Button (Only if isPlaced / onDelete provided) */}
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute -top-2 -right-2 bg-white border border-red-500 text-red-500 rounded-full p-0.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-red-50 focus:opacity-100"
          title="Remove"
          onPointerDown={(e) => e.stopPropagation()} // Prevent triggering drag
        >
          <X size={12} strokeWidth={3} />
        </button>
      )}
      
      {/* Công thức (Formula) sử dụng HTML Rendering (Fix lỗi hiển thị) */}
      <span 
        className={`font-bold leading-none text-center w-full truncate px-0.5 ${isPlaced ? 'text-base' : 'text-lg'}`}
        // Sử dụng data.formula hoặc fallback về data.symbol
        // Đảm bảo data.formula chứa thẻ HTML (ví dụ: H<sub>2</sub>O)
        dangerouslySetInnerHTML={{ __html: (data as any).formula || data.symbol }}
      />
      
      {/* Name - Render if requested */}
      {shouldShowName && (
        <span className="text-[9px] font-medium text-center leading-tight opacity-90 w-full truncate px-0.5">
          {data.name}
        </span>
      )}
    </div>
  );
};