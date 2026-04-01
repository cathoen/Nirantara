import Button from "./Button";
import Badge from "./Badge";

const Card = ({
  header,
  title,
  description,
  badges = [],
  buttonText = "Lihat Detail",
  onClick,
}) => {
  return (
    <div className="w-full bg-white rounded-xl p-6 md:p-8 flex flex-col justify-between">
      <div>
        <p className="text-gray-700 text-xs sm:text-sm mb-2">{header}</p>

        <h2 className="text-lg sm:text-xl font-semibold mb-2">{title}</h2>

        <div className="flex flex-wrap gap-3 mb-4">
          {badges.map((badge, index) => (
            <Badge key={index} icon={badge.icon} className={badge.className}>
              {badge.text}
            </Badge>
          ))}
        </div>

        {description && <p className="font-light text-xs sm:text-sm mb-4">{description}</p>}
      </div>

      <Button onClick={onClick} className="w-full bg-primary text-white hover:bg-[#243a63] !py-2 mt-3 !text-sm">
        {buttonText}
      </Button>
    </div>
  );
};

export default Card;
