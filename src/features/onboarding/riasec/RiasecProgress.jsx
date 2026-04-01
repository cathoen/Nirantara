const RiasecProgress = ({ current, total }) => {
  const percentage = Math.round(((current-1) / total) * 100);

  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 mb-2">
        <span className="text-xs sm:text-sm text-[#243653] font-medium">
          QUIZ RIASEC
        </span>

        <span className="text-xs sm:text-sm font-light text-gray-600">
          Step {current} of {total}
        </span>
      </div>

      <div className="w-full bg-[#F7F6F2] border border-[#D9D9D9] rounded-full h-2 sm:h-3 overflow-hidden">
        <div
          className="bg-primary h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-end mt-1">
        <p className="text-xs sm:text-sm font-semibold text-primary">
          {percentage}%
        </p>
      </div>
    </div>
  );
};

export default RiasecProgress;