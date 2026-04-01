import dashboardCard from "../../assets/images/dashboard-card.png";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";

const DashboardCard = ({
  trek = "",
  title = "",
  description = "",
  progress = 0,
}) => {
  return (
    <div
      className="
        relative w-full rounded-xl
        p-6 md:p-8
        text-[#1F3A6F]
        grid gap-6
        md:grid-cols-[1fr_auto]
        md:items-stretch
      "
      style={{
        backgroundImage: `url(${dashboardCard})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* LEFT */}
      <div className="max-w-xl">
        <p className="text-sm sm:text-base flex items-center mb-8">
          <span className="rounded-full w-[14px] h-[14px] bg-[#1F3A6F] inline-block mr-4"></span>
          {trek}
        </p>

        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-nexa-bold font-medium mb-3 leading-snug">
          Halo, Budi Setiawan! <br />
          {title}
        </h1>

        <p className="text-sm sm:text-base md:text-lg">
          {description}
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-row md:flex-col md:justify-end justify-between items-center md:items-end gap-4">
        
        {/* PROGRESS */}
        <div className="text-left md:text-right">
          <p className="text-xl sm:text-3xl md:text-3xl lg:text-4xl font-bold">
            {progress}%
          </p>
          <p className="text-sm sm:text-base md:text-lg">
            progress keseluruhan
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;