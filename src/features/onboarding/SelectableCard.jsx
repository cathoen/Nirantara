import { Check } from "lucide-react";

const SelectableCard = ({
  title,
  description,
  selected = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer rounded-xl border p-4 transition-all duration-200
        ${selected ? "border-primary bg-[#F3F6FB]" : "border-gray-200 bg-white"}
        hover:border-primary
      `}
    >
      <div
        className={`
          absolute top-3 right-3 w-5 h-5 rounded-lg flex items-center justify-center
          ${selected ? "bg-primary text-white" : "border border-gray-300"}
        `}
      >
        {selected && <Check size={14} />}
      </div>

      <h3 className="font-semibold text-sm sm:text-base">
        {title}
      </h3>

      <p className="text-xs sm:text-sm text-gray-500">
        {description}
      </p>
    </div>
  );
};

export default SelectableCard;