import PageTitle from "../../components/ui/PageTitle";
import SearchBar from "../../components/ui/SearchBar";
import Card from "../../components/ui/Card";
import BackButton from "../../components/ui/BackButton";
import Button from "../../components/ui/Button";
import { GraduationCap, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { dataBeasiswa } from "../../features/beasiswa/dataBeasiswa";

const InformasiBeasiswaPage = () => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, [selected]);

  const data = [
    {
      slug: "google-scholarship",
      header: "Google Foundation",
      title: "Beasiswa Perempuan di Bidang Teknologi",
      description:
        "Beasiswa untuk mahasiswi berprestasi di bidang teknologi yang mendukung pengembangan akademik dan profesional di dunia digital.",
      buttonText: "Lihat Detail",
      badges: [
        {
          icon: GraduationCap,
          text: "Semua Jurusan",
          className: "bg-[#FFFCDC] text-[#A88617] border[#FFD000]",
        },
        {
          icon: Calendar,
          text: "26 Maret 2026",
          className: "bg-[#E6F1FF] text-[#2E66B4] border-[#5DA6FF]",
        },
      ],
    },
    {
      slug: "microsoft-scholarship",
      header: "Microsoft Scholarship",
      title: "Microsoft Future Talent Scholarship",
      description:
        "Program beasiswa untuk mahasiswa teknologi yang ingin mengembangkan kemampuan di bidang cloud, AI, dan software development.",
      buttonText: "Lihat Detail",
      badges: [
        {
          icon: GraduationCap,
          text: "Teknik Informatika",
          className: "bg-[#FFFCDC] text-[#A88617] border[#FFD000]",
        },
        {
          icon: Calendar,
          text: "10 April 2026",
          className: "bg-blue-100 text-[#2E66B4] border-[#5DA6FF]",
        },
      ],
    },
    {
      slug: "meta-scholarship",
      header: "Meta Education",
      title: "Meta Digital Innovation Scholarship",
      description:
        "Beasiswa bagi mahasiswa yang memiliki minat dalam pengembangan teknologi digital, produk, dan inovasi berbasis platform.",
      buttonText: "Lihat Detail",
      badges: [
        {
          icon: GraduationCap,
          text: "Semua Jurusan",
          className: "bg-[#FFFCDC] text-[#A88617] border[#FFD000]",
        },
        {
          icon: Calendar,
          text: "5 Mei 2026",
          className: "bg-blue-100 text-[#2E66B4] border-[#5DA6FF]",
        },
      ],
    },
    {
      slug: "apple-scholarship",
      header: "Apple Developer Academy",
      title: "Apple Future Developer Scholarship",
      description:
        "Program dukungan pendidikan untuk mahasiswa yang ingin menjadi developer profesional di ekosistem Apple.",
      buttonText: "Lihat Detail",
      badges: [
        {
          icon: GraduationCap,
          text: "Teknologi Informasi",
          className: "bg-[#FFFCDC] text-[#A88617] border[#FFD000]",
        },
        {
          icon: Calendar,
          text: "18 Juni 2026",
          className: "bg-blue-100 text-[#2E66B4] border-[#5DA6FF]",
        },
      ],
    },
  ];

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const DetailBeasiswa = ({ scholarship, onBack }) => {
    if (!scholarship) return null;

    return (
      <>
        <BackButton onClick={onBack} />
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 py-8">{scholarship.title}</h1>

        <div className="bg-white p-6 sm:p-8 rounded-xl space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-gray-800">Deskripsi Beasiswa</h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{scholarship.description}</p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">Detail Beasiswa</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-700">
              {scholarship.details.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">Ketentuan</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-700">
              {scholarship.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <a href={scholarship.to} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-primary text-white hover:bg-[#243a63]">
                Daftar
              </Button>
            </a>
          </div>
        </div>
      </>
    );
  };

  return (
    <div>
      {selected ? (
        <DetailBeasiswa
          scholarship={selected}
          onBack={() => setSelected(null)}
        />
      ) : (
        <>
          <div className="flex max-sm:flex-col sm:justify-between sm:items-end">
            <div>
              <PageTitle title="Informasi Beasiswa" />
              <p className="text-sm sm:text-base text-gray-700 mt-1 mb-6">{filteredData.length} beasiswa tersedia</p>
            </div>
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {filteredData.length === 0
              ? <p className="col-span-2 text-gray-500 sm:py-8 text-sm sm:text-base">Tidak ada beasiswa yang tersedia</p>
              : filteredData.map((item, index) => (
                <Card
                  key={index}
                  header={item.header}
                  title={item.title}
                  description={item.description}
                  buttonText={item.buttonText}
                  badges={item.badges}
                  onClick={() => setSelected(dataBeasiswa[item.slug])}
                />
              ))
            }
          </div>
        </>
      )}
    </div>
  );
};

export default InformasiBeasiswaPage;