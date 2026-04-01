import DashboardCard from "../../features/dashboard/DashboardCard";
import ProgressDashboard from "../../features/dashboard/ProgressDashboard";
import ProcessDashboard from "../../features/dashboard/ProcessDashboard";

const data = [
  { title: "Kesiapan Fundamental", status: "selesai" },
  { title: "Persiapan Industri", status: "selesai" },
  { title: "Pengembangan Soft Skill", status: "belum" },
];

const stages = [
  "Fundamental",
  "Persiapan Dunia Industri",
  "Membangun Pengalaman",
  "Eksposur Profesional",
  "Peluncuran Karier",
];

const CareerDashboardPage = () => {
  return (
    <div>
      <DashboardCard
        trek="TREK KARIR"
        title="Siap membangun karirmu?"
        description="Fokus pada kesiapan industri, kuasai tools yang relevan, dan bangun pengalaman nyata sebelum terjun ke dunia kerja."
        progress={80}
      />
      <div className="grid grid-cols-5 gap-4 mt-4 items-stretch">
        <div className="col-span-5 md:col-span-3">
          <ProgressDashboard stages={stages} currentStage="Eksposur Profesional" progress={80} />
        </div>
        <div className="col-span-5 md:col-span-2">
          <ProcessDashboard items={data} />
        </div>
      </div>
    </div>
  );
};

export default CareerDashboardPage;
