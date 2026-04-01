import { Check } from "lucide-react";

const options = [
  {
    label: "Sangat Tidak Setuju",
    value: 1,
    border: "border-[#FF0000]",
    bg: "bg-[#FFE4E4]",
    bg2: "bg-[#FF0000]",
  },
  {
    label: "Tidak Setuju",
    value: 2,
    border: "border-[#FF8C00]",
    bg: "bg-[#FFD9A3]",
    bg2: "bg-[#FF8C00]",
  },
  {
    label: "Netral",
    value: 3,
    border: "border-[#CBCBCB]",
    bg: "bg-[#F4F4F4]",
    bg2: "bg-[#CBCBCB]",
  },
  {
    label: "Setuju",
    value: 4,
    border: "border-[#29FF42]",
    bg: "bg-[#D2EFCB]",
    bg2: "bg-[#29FF42]",
  },
  {
    label: "Sangat Setuju",
    value: 5,
    border: "border-[#1E471D]",
    bg: "bg-[#BAD7BD]",
    bg2: "bg-[#1E471D]",
  },
];

const RiasecScale = ({ value, onChange, desc = "no", cursor }) => {
  return (
    <div className="w-full mt-6">
      <div className="grid grid-cols-5 gap-2 sm:gap-4 md:gap-6 max-w-sm sm:max-w-xl lg:max-w-2xl mx-auto">
        {options.map((opt) => {
          const isSelected = value === opt.value;

          return (
            <div
              key={opt.value}
              className={`${cursor || "cursor-pointer"} flex flex-col items-center`}
              onClick={() => onChange(opt.value)}
            >
              <div
                className={`
                  w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14
                  rounded-full border-2 flex items-center justify-center
                  transition-all duration-300
                  ${opt.border}
                  ${isSelected ? `${opt.bg2} scale-110` : `${opt.bg}`}
                `}
              >
                {isSelected && (
                  <Check
                    size={16}
                    className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-black"
                  />
                )}
              </div>

              {desc === "yes" && (
                <p className="text-[10px] sm:text-xs md:text-sm mt-2 text-center leading-tight">
                  {opt.label}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiasecScale;