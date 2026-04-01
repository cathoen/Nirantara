import logo from "../../assets/images/logo-color.png";
import Button from "../../components/ui/Button";
import InfoCard from "../../features/onboarding/InfoCard";
import { Link } from "react-router-dom";
import { Clock9, BriefcaseBusiness, FlaskConical, Circle } from "lucide-react";

const OnboardingWelcomePage = () => {
  const features = [
    "Rekomendasi karier <b>personal</b>",
    "Berdasarkan <b>minat & pendidikan</b>",
    "Roadmap belajar atau kerja yang <b>jelas</b>",
  ];

  const infoCards = [
    {
      icon: Clock9,
      title: "Setup Cepat",
      description: "Hanya butuh 2–3 menit",
    },
    {
      icon: BriefcaseBusiness,
      title: "Rekomendasi Karier",
      description: "3–5 pilihan sesuai profil kamu",
    },
    {
      icon: FlaskConical,
      title: "Berbasis Sains",
      description: "Menggunakan metode RIASEC",
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6 sm:p-10 lg:px-16 lg:py-14">
      <Link to="/"><img src={logo} alt="Nirantara" className="mb-6 md:mb-10 lg:mb-14 w-32" /></Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 sm:p-10 items-center flex w-full">
          <div className="w-full">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              Selamat Datang, Budi!
            </h1>

            <p className="sm:text-lg mb-6">
              Mari petakan langkahmu berikutnya dalam kurang dari 3 menit.
            </p>

            <div className="bg-[#F7F7F7] rounded-xl px-6 py-7 space-y-4 w-full">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-2 sm:gap-4">
                  <Circle className="w-2 h-2 sm:w-3 sm:h-3 text-primary fill-[#1F3A6F] shrink-0 mt-1.5" />
                  <p
                    className="text-sm sm:text-base"
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                </div>
              ))}

              <div className="pt-4">
                <Link to="/onboarding/1">
                  <Button className="w-full bg-primary text-white hover:bg-[#243a63]">
                    Mulai Sekarang
                  </Button>
                </Link>
                <div className="flex justify-center">
                  <Link to="/profile">
                    <Button className="text-[#757575]">Lewati dulu</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {infoCards.map((item, index) => (
            <InfoCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OnboardingWelcomePage;
