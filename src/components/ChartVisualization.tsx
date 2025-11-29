const ChartVisualization = () => {
  const months = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];
  
  return (
    <div className="relative w-full h-[240px] bg-white rounded-2xl p-5">
      {/* Chart container */}
      <div className="relative w-full h-full">
        {/* Y-axis grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-full h-px bg-[#F5F5F5]" />
          ))}
        </div>
        
        {/* Chart area with gradient */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0096FF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0096FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area fill */}
          <path
            d="M0,120 Q80,100 160,90 T320,80 L320,185 L0,185 Z"
            fill="url(#chartGradient)"
          />
          
          {/* Primary line */}
          <path
            d="M0,120 Q80,100 160,90 T320,80"
            fill="none"
            stroke="#0096FF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          
          {/* Secondary line */}
          <path
            d="M0,140 Q80,135 160,130 T320,125"
            fill="none"
            stroke="#B0DFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          
          {/* Tertiary line */}
          <path
            d="M0,150 Q80,145 160,142 T320,138"
            fill="none"
            stroke="#0088D9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        
        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 text-[11px] font-bold text-text-secondary">
          {months.map((month, i) => (
            <span key={i}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartVisualization;
