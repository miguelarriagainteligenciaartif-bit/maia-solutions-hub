const GridArrowIcon = () => (
  <svg 
    width="64" 
    height="64" 
    viewBox="0 0 64 64" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 3x3 Grid */}
    <g stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round">
      {/* Horizontal lines */}
      <line x1="8" y1="20" x2="32" y2="20" />
      <line x1="8" y1="28" x2="32" y2="28" />
      <line x1="8" y1="36" x2="32" y2="36" />
      <line x1="8" y1="44" x2="32" y2="44" />
      
      {/* Vertical lines */}
      <line x1="8" y1="20" x2="8" y2="44" />
      <line x1="16" y1="20" x2="16" y2="44" />
      <line x1="24" y1="20" x2="24" y2="44" />
      <line x1="32" y1="20" x2="32" y2="44" />
    </g>
    
    {/* Ascending arrow */}
    <g stroke="#007BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="40" y1="32" x2="56" y2="16" />
      <polyline points="48,16 56,16 56,24" />
    </g>
  </svg>
);

export default GridArrowIcon;