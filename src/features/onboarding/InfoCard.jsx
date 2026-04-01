const InfoCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-white rounded-xl p-6 md:p-8 lg:p-12 flex gap-8 items-center">
      <Icon className="w-8 h-8 sm:w-12 sm:h-12 text-[#4C6B9C]" />
      <div>
        <p className="font-semibold sm:text-lg">{title}</p>
        <p className="text-sm sm:text-base">{description}</p>
      </div>
    </div>
  );
};

export default InfoCard;