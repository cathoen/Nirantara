import PageTitle from "../../components/ui/PageTitle";
import SearchBar from "../../components/ui/SearchBar";
import Card from "../../components/ui/Card";
import BackButton from "../../components/ui/BackButton";
import Button from "../../components/ui/Button";
import { Newspaper, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { dataProyek } from "../../features/proyek/dataProyek";

const ProjectInternshipPage = () => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, [selected]);

  const data = [
    {
      slug: "damkar-surabaya",
      header: "DamkarSurabaya.id",
      title: "Desain UI Mobile Apps untuk Keadaan Darurat di Surabaya",
      description:
        "Mampu UI design dan UX research untuk menghasilkan prototype desain aplikasi mobile menggunakan Figma.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "App Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "1 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
    {
      slug: "sparry-creative",
      header: "SparryCreative.co",
      title: "Redesain UI Website Premium untuk Digital Agency",
      description:
        "Mampu UI design dan UX research untuk melakukan redesain UI website premium bagi sebuah digital agency.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "Web Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "1 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
    {
      slug: "wealth-hacks",
      header: "Wealth Hacks",
      title: "Desain Website 1 Page untuk Channel Instagram",
      description:
        "Mampu UI dan web design untuk merancang one-page website yang mendukung platform media digital dalam menyampaikan konten edukatif.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "Web Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "1 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
    {
      slug: "edusmart",
      header: "EduSmart.id",
      title: "Desain Dashboard Platform Pembelajaran Online",
      description:
        "Merancang dashboard pembelajaran digital yang memudahkan siswa dalam mengakses materi dan memantau progres belajar.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "Dashboard Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "2 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
    {
      slug: "healthcare",
      header: "HealthCare.id",
      title: "Desain Aplikasi Mobile untuk Konsultasi Kesehatan",
      description:
        "Mendesain aplikasi mobile yang memungkinkan pengguna berkonsultasi dengan dokter secara online dengan pengalaman pengguna yang sederhana.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "Mobile App Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "2 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
    {
      slug: "travelmate",
      header: "TravelMate",
      title: "Perancangan UI Aplikasi Booking Travel dan Wisata",
      description:
        "Membuat desain UI aplikasi travel untuk memudahkan pengguna dalam mencari destinasi wisata dan melakukan pemesanan perjalanan.",
      buttonText: "Detail Proyek",
      badges: [
        {
          icon: Newspaper,
          text: "App Design",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
        {
          icon: Clock,
          text: "3 Bulan",
          className: "bg-[#F2F2F2] text-[#333333] border-[#C0C0C0]",
        },
      ],
    },
  ];

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const DetailProject = ({ project, onBack }) => {
    if (!project) return null;

    return (
      <>
        <BackButton onClick={onBack} />
        <h1 className="text-2xl lg:text-3xl font-bold my-8">{project.title}</h1>

        <div className="bg-white p-6 sm:p-8 rounded-xl space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-gray-800">Deskripsi Proyek</h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{project.description}</p>
          </div>

          <hr className="border-gray-200" />

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">Design Style</h2>
              <p className="text-sm sm:text-base text-gray-700">{project.designStyle}</p>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">Colour</h2>
              <p className="text-sm sm:text-base text-gray-700">{project.colour}</p>
            </div>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">Notes</h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{project.notes}</p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">File Output</h2>
            <p className="text-sm sm:text-base text-gray-700">{project.fileOutput}</p>
          </div>

          <div className="pt-2">
            <a href={project.to} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-primary text-white hover:bg-[#243a63]">
                Daftar
              </Button>
            </a>
          </div>
        </div >
      </>
    );
  };

  return (
    <div>
      {selected ? (
        <DetailProject
          project={selected}
          onBack={() => setSelected(null)}
        />
      ) : (
        <>
          <div className="flex max-sm:flex-col max-sm:gap-6 sm:justify-between sm:items-end">
            <PageTitle title="Magang Berbasis Proyek" />
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {filteredData.length === 0
              ? <p className="col-span-2 text-gray-500 sm:py-8 text-sm sm:text-base">Tidak ada proyek yang tersedia</p>
              : filteredData.map((item, index) => (
                <Card
                  key={index}
                  header={item.header}
                  title={item.title}
                  description={item.description}
                  buttonText={item.buttonText}
                  badges={item.badges}
                  onClick={() => setSelected(dataProyek[item.slug])}
                />
              ))
            }
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectInternshipPage;