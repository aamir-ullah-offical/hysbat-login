import { TrendingUp } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string;
  change: string;
  changeText: string;
  showChart?: boolean;
}

const DashboardCard = ({ title, value, change, changeText, showChart = false }: DashboardCardProps) => {
  return (
    <div 
      className="relative bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-[0_22px_44px_-11px_rgba(10,13,18,0.18),0_4px_4px_-2px_rgba(10,13,18,0.04)]"
      style={{ backdropFilter: 'blur(7.47368px)' }}
    >
      {showChart && (
        <h3 className="text-text-primary font-bold text-[17px] leading-[22px] mb-3">
          {title}
        </h3>
      )}
      
      <div className="flex items-end gap-4">
        <div className="flex-1">
          <div className="text-text-primary font-normal text-[28px] leading-9 mb-4">
            {value}
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-[#079455]">
              <TrendingUp className="w-4 h-4" />
              <span className="font-semibold text-[14px] leading-5">{change}</span>
            </div>
            <span className="text-text-secondary font-semibold text-[13px] leading-5">
              {changeText}
            </span>
          </div>
        </div>
        
        {showChart && (
          <div className="w-[75px] h-[75px] rounded-full relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="37.5"
                cy="37.5"
                r="32"
                fill="none"
                stroke="#E9EAEB"
                strokeWidth="10"
              />
              <circle
                cx="37.5"
                cy="37.5"
                r="32"
                fill="none"
                stroke="#0096FF"
                strokeWidth="10"
                strokeDasharray="201"
                strokeDashoffset="50"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
