import { Check } from "lucide-react";
import ProgressBar from "../../components/ui/ProgressBar";

const ProgressDashboard = ({ stages = [], currentStage = "Eksplorasi", progress = 30 }) => {
  return (
    <div className="w-full rounded-xl bg-white p-6 md:p-8 h-full">
      <h2 className="font-semibold text-lg sm:text-xl text-gray-800">
        Ringkasan Progress
      </h2>

      <div className="border-b border-[#9D9D9D] my-4"></div>

      <p className="text-sm md:text-base text-[#212121] mb-4">
        Tahap saat ini : <span className="font-bold">{currentStage}</span>
      </p>

      <ProgressBar value={progress} max={100} />

      <div className="flex flex-wrap gap-3 mt-6">
        {stages.map((stage, index) => {
          const isActive = stage === currentStage;
          const isDone = stages.indexOf(currentStage) > index;

          return (
            <div
              key={stage}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm
                border
                ${
                  isDone
                    ? "bg-[#F1FFEF] border-[#1DDA00] text-[#2A6D1F]"
                    : isActive
                      ? "bg-[#FFFCDC] border-[#FFD000] text-[#A88617]"
                      : "bg-[#F7F6F2] border-[#C0C0C0] text-[#333333]"
                }
              `}
            >
              {stage}

              {isDone && <Check size={16} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressDashboard;
