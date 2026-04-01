import DashboardCard from "../../features/dashboard/DashboardCard";
import ProgressDashboard from "../../features/dashboard/ProgressDashboard";
import ProcessDashboard from "../../features/dashboard/ProcessDashboard";

const data = [
  { title: "Kuis Karir", status: "selesai" },
  { title: "Refleksi Minat", status: "progress" },
  { title: "Pemetaan Skill", status: "belum" },
];

const stages = [
  "Orientasi",
  "Eksplorasi",
  "Peminatan",
  "Persiapan",
  "Finalisasi",
];

const EducationalDashboardPage = () => {
  return (
    <div>
      <DashboardCard
        trek="TREK EDUKASI"
        title="Mari lanjutkan perjalananmu!?"
        description="Kamu sudah mulai dengan baik. Tetap konsisten dan kamu akan mencapai tujuanmu."
        progress={33}
      />
      <div className="grid grid-cols-5 gap-4 mt-4 items-stretch">
        <div className="col-span-5 md:col-span-3">
          <ProgressDashboard stages={stages} currentStage="Eksplorasi" progress={33} />
        </div>
        <div className="col-span-5 md:col-span-2">
          <ProcessDashboard items={data} />
        </div>
      </div>
    </div>
  );
};

export default EducationalDashboardPage;
