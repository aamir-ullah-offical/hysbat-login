const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10">
        {/* Top union - gradient bars */}
        <div className="absolute inset-0">
          <div 
            className="absolute w-1.5 h-5 left-0 top-0"
            style={{
              background: 'linear-gradient(359.89deg, #005D96 0%, #005D96 30%, #015E98 32%, #1773B0 56.99%, #257FBF 80.99%, #2A84C5 99.99%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
          <div 
            className="absolute w-1.5 h-6 left-2 top-3.5"
            style={{
              background: 'linear-gradient(359.8deg, #005D96 -0.01%, #005D96 29.98%, #015E98 31.98%, #1773B0 56.97%, #257FBF 80.96%, #2A84C5 99.96%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
          <div 
            className="absolute w-1.5 h-7 left-4 top-1"
            style={{
              background: 'linear-gradient(359.85deg, #005D96 -2.01%, #005D96 27.23%, #015E98 29.18%, #1773B0 53.55%, #257FBF 76.94%, #2A84C5 95.45%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
        </div>
        
        {/* Bottom union - gradient bars */}
        <div className="absolute inset-0">
          <div 
            className="absolute w-1.5 h-5 left-0.5 bottom-0"
            style={{
              background: 'linear-gradient(355.84deg, rgba(0, 93, 150, 0) -28.01%, rgba(0, 93, 150, 0.1) 36.5%, rgba(6, 99, 157, 0.25) 64.46%, rgba(24, 115, 177, 0.63) 128.98%, #2A84C5 187.04%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
          <div 
            className="absolute w-1.5 h-6 left-2.5 bottom-2"
            style={{
              background: 'linear-gradient(354.95deg, rgba(0, 93, 150, 0) -65.06%, rgba(0, 93, 150, 0.1) 13.12%, rgba(6, 99, 157, 0.25) 47%, rgba(24, 115, 177, 0.63) 125.19%, #2A84C5 195.55%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
          <div 
            className="absolute w-1.5 h-7 left-4.5 bottom-1"
            style={{
              background: 'linear-gradient(357.62deg, rgba(0, 93, 150, 0) -29.14%, rgba(0, 93, 150, 0.1) 30.36%, rgba(6, 99, 157, 0.25) 56.14%, rgba(24, 115, 177, 0.63) 115.64%, #2A84C5 169.19%)',
              transform: 'rotate(-6.39deg)',
            }}
          />
        </div>
      </div>
      
      <span 
        className="text-[22px] font-bold font-josefin leading-[22px]"
        style={{
          background: 'linear-gradient(90deg, #0096FF 0%, #005A99 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        HYSABAT
      </span>
    </div>
  );
};

export default Logo;
