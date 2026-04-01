import OnboardingLayout from "../../../layouts/OnboardingLayout";
import { calculateRiasec } from "./calculateRiasec";
import { riasecQuestions } from "../../../data/riasecQuestions";
import { riasecMeta } from "../../../data/riasecMeta";
import { riasecCareer } from "../../../data/riasecCareer";
import { riasecDescription } from "../../../data/riasecDescription";
import RiasecChart from "./RiasecChart";
import Button from "../../../components/ui/Button";
import { useNavigate } from "react-router-dom";

export default function RiasecResult({ answers }) {
  const navigate = useNavigate();

  const result = calculateRiasec(answers, riasecQuestions);

  const sorted = Object.entries(result).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][0];

  const chartData = sorted.map(([key, val]) => ({
    name: key,
    value: val,
    color: riasecMeta[key].color,
  }));

  return (
    <div className="bg-white rounded-xl p-6 md:p-16">
      <span className="text-xs sm:text-sm text-[#243653] font-medium">
        QUIZ RIASEC
      </span>
      <h2 className="text-xl md:text-2xl font-bold text-[#212121] mb-2 mt-8">
        HASIL TES RIASEC
      </h2>
      <p className="text-sm md:text-base mb-4">
        Berikut adalah minat karir berdasarkan jawaban tes Anda:
      </p>

      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* LEFT */}
        <div>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <RiasecChart data={chartData} top={top} />

            <div className="w-full space-y-3">
              {sorted.map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between text-sm">
                    <span>{riasecMeta[key].label}</span>
                    <span>{val}</span>
                  </div>

                  <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(val / 25) * 100}%`,
                        backgroundColor: riasecMeta[key].color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-5 rounded-xl bg-[#FFE07C] border text-sm leading-relaxed">
            <p>
              Berdasarkan hasil tes Anda, Anda paling cocok dalam bidang{" "}
              <strong>{riasecMeta[top].label}</strong>. {riasecDescription[top]}{" "}
              Eksplorasi lebih lanjut jalur karier yang sesuai dapat membantu
              Anda memahami peluang yang tersedia dan mengembangkan potensi Anda
              secara maksimal.
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h2 className="font-semibold mb-4 text-lg">Rekomendasi Karier Untuk Anda</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {riasecCareer[top].map((job, i) => (
              <div key={i} className="p-4 border-2 border-[#EAEAEA] rounded-xl">
                <h3 className="font-medium">{job.title}</h3>
                <p className="text-sm text-[#757575] mt-1">{job.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-end">
            <Button
              onClick={() => navigate("/career")}
              className="bg-primary text-white w-full"
            >
              Lanjut
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
