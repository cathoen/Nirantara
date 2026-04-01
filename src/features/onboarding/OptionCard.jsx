const OptionCard = ({ icon: Icon, label, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between px-8 py-6 rounded-lg cursor-pointer transition text-sm sm:text-base
      ${selected ? "bg-[#F0F3F9]" : "bg-[#F7F7F7]"}`}
    >
      <div className="flex items-center gap-3">
        {Icon && <Icon size={24} />}
        <span>{label}</span>
      </div>

      <div
        className={`w-4 h-4 rounded-full border-2 border-[#4C6B9C]
        ${selected ? "bg-[#4C6B9C]" : ""}`}
      />
    </div>
  );
};

export default OptionCard;