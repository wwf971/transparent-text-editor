import React, { useRef, useCallback, useState, useEffect } from 'react';
import { CrossIcon } from '@wwf971/react-comp-misc';
import ColorPalette from './ColorPalette.jsx';

function Header({ 
  colors, 
  textColor, 
  onColorSelect, 
  alwaysOnTop, 
  onToggleAlwaysOnTop, 
  onClose,
  onMinimize,
  onMaximize,
  fontSize,
  onFontSizeChange
}) {
  const intervalRef = useRef(null);
  const [inputValue, setInputValue] = useState(String(fontSize));

  useEffect(() => {
    setInputValue(String(fontSize));
  }, [fontSize]);

  const handleFontSizeInput = (e) => {
    setInputValue(e.target.value);
  };

  const handleFontSizeBlur = () => {
    const numValue = parseInt(inputValue, 10);
    if (isNaN(numValue) || numValue < 8 || numValue > 72) {
      setInputValue(String(fontSize));
    } else {
      onFontSizeChange(numValue);
    }
  };

  const incrementFontSize = useCallback(() => {
    onFontSizeChange(prev => Math.min(72, prev + 1));
  }, [onFontSizeChange]);

  const decrementFontSize = useCallback(() => {
    onFontSizeChange(prev => Math.max(8, prev - 1));
  }, [onFontSizeChange]);

  const startIncrement = () => {
    incrementFontSize();
    intervalRef.current = setInterval(incrementFontSize, 100);
  };

  const startDecrement = () => {
    decrementFontSize();
    intervalRef.current = setInterval(decrementFontSize, 100);
  };

  const stopChange = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <div className="header">
      <div className="drag-handle">
        <svg width="16" height="16" viewBox="0 0 16 16">
          <circle cx="3" cy="3" r="1.5" fill="#666" />
          <circle cx="8" cy="3" r="1.5" fill="#666" />
          <circle cx="13" cy="3" r="1.5" fill="#666" />
          <circle cx="3" cy="8" r="1.5" fill="#666" />
          <circle cx="8" cy="8" r="1.5" fill="#666" />
          <circle cx="13" cy="8" r="1.5" fill="#666" />
          <circle cx="3" cy="13" r="1.5" fill="#666" />
          <circle cx="8" cy="13" r="1.5" fill="#666" />
          <circle cx="13" cy="13" r="1.5" fill="#666" />
        </svg>
      </div>
      <ColorPalette 
        colors={colors}
        textColor={textColor}
        onColorSelect={onColorSelect}
      />
      <div className="font-size-control">
        <input 
          type="text" 
          className="font-size-input" 
          value={inputValue}
          onChange={handleFontSizeInput}
          onBlur={handleFontSizeBlur}
        />
        <div className="font-size-buttons">
          <button 
            className="font-size-up" 
            onMouseDown={startIncrement}
            onMouseUp={stopChange}
            onMouseLeave={stopChange}
          >
            <svg width="12" height="8" viewBox="0 0 12 8">
              <path d="M6 0 L12 8 L0 8 Z" fill="#333"/>
            </svg>
          </button>
          <button 
            className="font-size-down" 
            onMouseDown={startDecrement}
            onMouseUp={stopChange}
            onMouseLeave={stopChange}
          >
            <svg width="12" height="8" viewBox="0 0 12 8">
              <path d="M6 8 L12 0 L0 0 Z" fill="#333"/>
            </svg>
          </button>
        </div>
      </div>
      <label className="toggle-container">
        <input 
          type="checkbox" 
          checked={alwaysOnTop} 
          onChange={onToggleAlwaysOnTop}
          className="toggle-checkbox"
        />
        <span className="toggle-label">Always on top</span>
      </label>
      <div style={{ flex: 1 }}></div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '0px' }}>
        <button className="minimize-button" onClick={onMinimize} style={{ marginRight: 6 }}>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <rect x="3" y="6" width="8" height="2" fill="#333"/>
          </svg>
        </button>
        <button className="maximize-button" onClick={onMaximize} style={{ marginRight: 6 }}>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <rect x="3" y="3" width="8" height="8" fill="none" stroke="#333" strokeWidth="2"/>
          </svg>
        </button>
        <button className="close-button" onClick={onClose}>
          <CrossIcon size={14} color="#333" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

export default Header;
