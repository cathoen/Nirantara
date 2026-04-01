import { Check } from "lucide-react";

const StepIndicator = ({ currentStep, totalSteps = 4 }) => {
    if (currentStep.endsWith("a") || currentStep.endsWith("b")) {
        currentStep = currentStep.slice(0, 1);
    }
    currentStep = Number(currentStep);
  return (
    <div className="w-full flex items-center mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const step = index + 1;

        return (
          <div key={step} className={`flex items-center ${step === totalSteps ? "" : "flex-1"}`}>
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium shrink-0 transition-all duration-700
              ${currentStep === step ? "bg-[#D2DAE9]" : ""}
              ${currentStep > step ? "bg-primary text-white" : ""}
              `}
            >
              {currentStep > step ? <Check size={18} /> : step}
            </div>

            {step !== totalSteps && (
              <div className="flex-1 h-0.5 mx-2 bg-[#757575] rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width: currentStep > step ? "100%" : "0%",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;