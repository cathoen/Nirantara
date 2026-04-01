import { useState, useEffect } from "react";
import OnboardingLayout from "../../layouts/OnboardingLayout";
import RiasecProgress from "../../features/onboarding/riasec/RiasecProgress";
import RiasecScale from "../../features/onboarding/riasec/RiasecScale";
import RiasecResult from "../../features/onboarding/riasec/RiasecResult";
import { riasecQuestions } from "../../data/riasecQuestions";
import Button from "../../components/ui/Button";

export default function OnboardingRiasecPage() {
  const [answers, setAnswers] = useState({});
  const [currentPage, setCurrentPage] = useState(0);

  const QUESTIONS_PER_PAGE = 5;

  const totalPages = Math.ceil(riasecQuestions.length / QUESTIONS_PER_PAGE);

  const startIndex = currentPage * QUESTIONS_PER_PAGE;

  const currentQuestions = riasecQuestions.slice(
    startIndex,
    startIndex + QUESTIONS_PER_PAGE,
  );

  const isPageComplete = currentQuestions.every((q) => answers[q.id]);

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      setCurrentPage(totalPages);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <OnboardingLayout>
      {currentPage < totalPages ? (
        <>
          <RiasecProgress current={currentPage + 1} total={totalPages} />

          <h2 className="text-center text-base sm:text-lg md:text-xl font-medium mt-4 px-2">
            Pilih seberapa akurat pernyataan ini mencerminkan diri Anda
          </h2>

          <RiasecScale desc="yes" cursor="cursor-default" />

          <div className="bg-white rounded-xl py-4 px-8 sm:py-8 sm:px-16 md:py-12 md:px-24 xl:px-48 mt-6 sm:mt-10 text-center">
            {currentQuestions.map((q, index) => (
              <div key={q.id} className={`${index !== 4 ? "border-b border-gray-300" : ""} ${index !== 0 ? "py-8 sm:py-12" : "pb-8 sm:pb-12"}`}>
                <p className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
                  {q.text}
                </p>

                <RiasecScale
                  value={answers[q.id]}
                  onChange={(val) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [q.id]: val,
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between gap-4">
            {currentPage > 0 ? (
              <Button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="w-full sm:w-auto sm:px-16 bg-[#D9D9D9]"
              >
                Kembali
              </Button>
            ) : (
              <div />
            )}

            <Button
              onClick={handleNext}
              disabled={!isPageComplete}
              className="w-full sm:w-auto sm:px-16 bg-primary text-white disabled:bg-[#D9D9D9] disabled:text-[#D9D9D9] disabled:cursor-not-allowed"
            >
              {currentPage === totalPages - 1 ? "Selesai" : "Lanjut"}
            </Button>
          </div>
        </>
      ) : (
        <RiasecResult answers={answers} />
      )}
    </OnboardingLayout>
  );
}
