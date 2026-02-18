import React from 'react';

function ColorPalette({ colors, textColor, onColorSelect }) {
  return (
    <div className="color-palette">
      {colors.map((color) => (
        <div
          key={color}
          className="color-swatch"
          style={{ backgroundColor: color }}
          onClick={() => onColorSelect(color)}
        />
      ))}
    </div>
  );
}

export default ColorPalette;
