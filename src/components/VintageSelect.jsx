import { useState, useRef, useEffect } from 'react';
import { CaretDown } from 'phosphor-react';
import './VintageSelect.css';

const VintageSelect = ({ options, value, onChange, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`vintage-select-wrapper ${className}`} ref={selectRef}>
      <div 
        className={`vintage-select-display ${isOpen ? 'open' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{value}</span>
        <CaretDown size={16} />
      </div>
      
      {isOpen && (
        <div className="vintage-select-dropdown vintage-card p-0">
          {options.map((opt, idx) => (
            <div 
              key={idx} 
              className={`vintage-select-option ${opt === value ? 'selected' : ''}`}
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VintageSelect;
