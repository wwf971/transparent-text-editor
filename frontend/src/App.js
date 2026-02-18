import React, { useState } from 'react';
import { CrossIcon, DragIcon } from '@wwf971/react-comp-misc';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [textColor, setTextColor] = useState('#000000');
  const [alwaysOnTop, setAlwaysOnTop] = useState(true);

  const colors = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080'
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

  return (
    <div className="app-container">
      <div className="color-palette">
        <div className="drag-handle">
          <DragIcon size={16} color="#666" />
        </div>
        <div style={{ flex: 1, WebkitAppRegion: 'drag', cursor: 'move' }}></div>
        {colors.map((color) => (
          <div
            key={color}
            className="color-swatch"
            style={{ backgroundColor: color }}
            onClick={() => setTextColor(color)}
          />
        ))}
        <div style={{ flex: 1, WebkitAppRegion: 'drag', cursor: 'move' }}></div>
        <label className="toggle-container">
          <input 
            type="checkbox" 
            checked={alwaysOnTop} 
            onChange={handleToggleAlwaysOnTop}
            className="toggle-checkbox"
          />
          <span className="toggle-label">Always on top</span>
        </label>
        <button className="close-button" onClick={handleClose}>
          <CrossIcon size={14} color="#333" strokeWidth={2} />
        </button>
      </div>
      <textarea
        className="text-editor"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ color: textColor }}
        placeholder="Paste or type your text here..."
        autoFocus
      />
    </div>
  );
}

export default App;
