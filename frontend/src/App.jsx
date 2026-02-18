import React, { useState, useRef } from 'react';
import Header from './Header.jsx';
import './App.css';
import { BORDER_COLOR, BORDER_WIDTH, ENABLE_MANUAL_RESIZE } from './Setting.js';

function App() {
  const [text, setText] = useState('');
  const [textColor, setTextColor] = useState('#000000');
  const [alwaysOnTop, setAlwaysOnTop] = useState(true);
  const [fontSize, setFontSize] = useState(18);
  const resizeState = useRef({ isResizing: false, direction: null, startBounds: null, startMouse: null });

  const colors = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500',
  ];

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.closeApp();
    }
  };

  const handleToggleAlwaysOnTop = async () => {
    const newValue = !alwaysOnTop;
    if (window.electronAPI) {
      await window.electronAPI.toggleAlwaysOnTop(newValue);
      setAlwaysOnTop(newValue);
    }
  };

  const handleMinimize = () => {
    if (window.electronAPI) {
      window.electronAPI.minimizeWindow();
    }
  };

  const handleMaximize = () => {
    if (window.electronAPI) {
      window.electronAPI.toggleMaximize();
    }
  };

  const handleResizeStart = async (e, direction) => {
    if (!ENABLE_MANUAL_RESIZE || !window.electronAPI) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const bounds = await window.electronAPI.getWindowBounds();
    resizeState.current = {
      isResizing: true,
      direction,
      startBounds: bounds,
      startMouse: { x: e.screenX, y: e.screenY }
    };

    const handleGlobalMouseMove = (e) => {
      if (!resizeState.current.isResizing) return;
      
      const { direction, startBounds, startMouse } = resizeState.current;
      const deltaX = e.screenX - startMouse.x;
      const deltaY = e.screenY - startMouse.y;
      
      const newBounds = { ...startBounds };
      
      if (direction.includes('right')) {
        newBounds.width = Math.max(300, startBounds.width + deltaX);
      }
      if (direction.includes('left')) {
        const newWidth = Math.max(300, startBounds.width - deltaX);
        newBounds.x = startBounds.x + (startBounds.width - newWidth);
        newBounds.width = newWidth;
      }
      if (direction.includes('bottom')) {
        newBounds.height = Math.max(200, startBounds.height + deltaY);
      }
      if (direction.includes('top')) {
        const newHeight = Math.max(200, startBounds.height - deltaY);
        newBounds.y = startBounds.y + (startBounds.height - newHeight);
        newBounds.height = newHeight;
      }
      
      window.electronAPI.setWindowBounds(newBounds);
    };

    const handleGlobalMouseUp = () => {
      resizeState.current = { isResizing: false, direction: null, startBounds: null, startMouse: null };
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };

    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);
  };

  return (
    <div 
      className="app-container" 
      style={{ 
        border: `${BORDER_WIDTH}px solid ${BORDER_COLOR}` 
      }}
    >
      {ENABLE_MANUAL_RESIZE && (
        <>
          <div className="resize-border resize-top" onMouseDown={(e) => handleResizeStart(e, 'top')} />
          <div className="resize-border resize-right" onMouseDown={(e) => handleResizeStart(e, 'right')} />
          <div className="resize-border resize-bottom" onMouseDown={(e) => handleResizeStart(e, 'bottom')} />
          <div className="resize-border resize-left" onMouseDown={(e) => handleResizeStart(e, 'left')} />
          <div className="resize-border resize-corner-tl" onMouseDown={(e) => handleResizeStart(e, 'top-left')} />
          <div className="resize-border resize-corner-tr" onMouseDown={(e) => handleResizeStart(e, 'top-right')} />
          <div className="resize-border resize-corner-bl" onMouseDown={(e) => handleResizeStart(e, 'bottom-left')} />
          <div className="resize-border resize-corner-br" onMouseDown={(e) => handleResizeStart(e, 'bottom-right')} />
        </>
      )}
      <Header 
        colors={colors}
        textColor={textColor}
        onColorSelect={setTextColor}
        alwaysOnTop={alwaysOnTop}
        onToggleAlwaysOnTop={handleToggleAlwaysOnTop}
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
        onClose={handleClose}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
      />
      <textarea
        className="text-editor"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ 
          color: textColor,
          fontSize: `${fontSize}px`
        }}
        placeholder="Paste or type your text here..."
        autoFocus
        spellCheck="false"
        autoCorrect="off"
        autoCapitalize="off"
        autoComplete="off"
      />
    </div>
  );
}

export default App;
