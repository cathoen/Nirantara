import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import OnboardingLayout from "../../layouts/OnboardingLayout";
import Button from "../../components/ui/Button";
import OptionCard from "../../features/onboarding/OptionCard";
import SelectableCard from "../../features/onboarding/SelectableCard";
import StepIndicator from "../../features/onboarding/StepIndicator";
import { LibraryBig, Wrench, GraduationCap } from "lucide-react";

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { step } = useParams();

  const currentStep = step || "1";

  const [formData, setFormData] = useState({
    education: "SMA",
    smkReady: "yes",
    careerReady: "yes",
    goal: "study",
  });

  const updateData = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const bidang = [
    {
      title: "Software",
      description: "Membangun sistem & aplikasi",
    },
    {
      title: "Desain",
      description: "UI/UX & desain kreatif",
    },
    {
      title: "Data",
      description: "Analisis data & insight",
    },
    {
      title: "Pemasaran",
      description: "Strategi & branding",
    },
    {
      title: "Keuangan",
      description: "Manajemen & analisis keuangan",
    },
    {
      title: "SDM",
      description: "Pengelolaan sumber daya manusia",
    },
    {
      title: "Bisnis",
      description: "Strategi & pengembangan usaha",
    },
    {
      title: "Teknik",
      description: "Rekayasa & pengembangan teknologi",
    },
  ];

  const [selected, setSelected] = useState([]);

  const toggleSelect = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  const stepFlow = {
    1: (data) => {
      if (data.education === "SMK") return "2a";
      return "2b";
    },

    "2a": (data) => {
      if (data.smkReady === "yes") return "3b";
      return "2b";
    },

    "2b": (data) => {
      if (data.careerReady === "yes") return "3b";
      return "3a";
    },

    "3a": () => "/onboarding/riasec",

    "3b": () => "4b",

    "4b": (data) => {
      if (data.goal === "study") return "/educational";
      if (data.goal === "work") return "/career";
    },
  };

  const handleNext = () => {
    const next = stepFlow[currentStep](formData);

    if (next.startsWith("/")) {
      navigate(next);
    } else {
      navigate(`/onboarding/${next}`);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <OnboardingLayout>
      <div className="bg-white rounded-xl w-full p-6 sm:p-10 lg:p-12">
      <StepIndicator currentStep={currentStep} />

      {currentStep === "1" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Pendidikan terakhir Anda?
          </h2>

          <p className="text-sm sm:text-base mb-6">
            Kami akan menggunakan informasi ini untuk mempersonalisasi jalur
            karier dan peluang yang sesuai dengan latar belakang Anda.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-40">
            <OptionCard
              icon={LibraryBig}
              label="SMA"
              selected={formData.education === "SMA"}
              onClick={() => updateData("education", "SMA")}
            />
            <OptionCard
              icon={Wrench}
              label="SMK"
              selected={formData.education === "SMK"}
              onClick={() => updateData("education", "SMK")}
            />
            <OptionCard
              icon={GraduationCap}
              label="S1/S2"
              selected={formData.education === "S1/S2"}
              onClick={() => updateData("education", "S1/S2")}
            />
          </div>
        </>
      )}

      {/* STEP 2A */}
      {currentStep === "2a" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Sudah tahu apa karier impian Anda?
          </h2>

          <p className="text-sm sm:text-base mb-6">
            Jawaban Anda akan membantu kami memberikan panduan yang sesuai
            dengan tahapan saat ini.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-40">
            <OptionCard
              label="Ya, saya sudah punya beberapa pilihan"
              selected={formData.smkReady === "yes"}
              onClick={() => updateData("smkReady", "yes")}
            />
            <OptionCard
              label="Belum, saya masih mencari tahu"
              selected={formData.smkReady === "no"}
              onClick={() => updateData("smkReady", "no")}
            />
          </div>
        </>
      )}

      {/* STEP 2B */}
      {currentStep === "2b" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Apakah jurusan Anda sudah sesuai dengan minat dan keahlian Anda?
          </h2>

          <p className="text-sm sm:text-base mb-6">
            Ini membantu kami memahami apakah Anda sudah berada di jalur yang
            tepat atau perlu eksplorasi lebih lanjut.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-40">
            <OptionCard
              label="Ya"
              selected={formData.careerReady === "yes"}
              onClick={() => updateData("careerReady", "yes")}
            />
            <OptionCard
              label="Tidak"
              selected={formData.careerReady === "no"}
              onClick={() => updateData("careerReady", "no")}
            />

            <OptionCard
              label="Belum yakin"
              selected={formData.careerReady === "notsure"}
              onClick={() => updateData("careerReady", "notsure")}
            />
          </div>
        </>
      )}

      {/* STEP 3A */}
      {currentStep === "3a" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Siap mengikuti Tes Minat Karier RIASEC?
          </h2>

          <p className="text-sm sm:text-base mb-64">
            Kenali minat karier Anda lewat tes RIASEC. Tes ini akan memerlukan
            waktu sekitar 5–10 menit.
          </p>
        </>
      )}

      {/* STEP 3B */}
      {currentStep === "3b" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Bidang atau jurusan apa yang Anda minati?
          </h2>

          <p className="text-sm sm:text-base mb-6">
            Pilih satu atau beberapa bidang yang sesuai dengan latar belakang
            akademik atau minat Anda.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-15">
            {bidang.map((item, index) => (
              <SelectableCard
                key={index}
                title={item.title}
                description={item.description}
                selected={selected.includes(item.title)}
                onClick={() => toggleSelect(item.title)}
              />
            ))}
          </div>
        </>
      )}

      {/* STEP 4B */}
      {currentStep === "4b" && (
        <>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">
            Langkah apa yang ingin Anda ambil selanjutnya?
          </h2>

          <p className="text-sm sm:text-base mb-6">
            Pilihan ini akan membantu kami menyesuaikan panduan berdasarkan tujuan studi atau karier Anda.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-40">
            <OptionCard
              label="Lanjut kuliah"
              selected={formData.goal === "study"}
              onClick={() => updateData("goal", "study")}
            />
            <OptionCard
              label="Mulai bekerja"
              selected={formData.goal === "work"}
              onClick={() => updateData("goal", "work")}
            />
          </div>
        </>
      )}

      {/* BUTTON */}
      <div className="flex justify-between mt-8">
        <Button className="bg-[#EDEDED] px-8 md:px-10 lg:px-12" onClick={handleBack}>
          Kembali
        </Button>

        <Button className="bg-primary text-white px-12 md:px-24 lg:px-32" onClick={handleNext}>
          Lanjut
        </Button>
      </div>
      </div>
    </OnboardingLayout>
  );
}
