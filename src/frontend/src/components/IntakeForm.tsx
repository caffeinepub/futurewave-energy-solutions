import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { UserInputs } from "../recommendationEngine";

interface IntakeFormProps {
  onComplete: (inputs: UserInputs) => void;
  onBack: () => void;
  initialStep?: number;
}

const steps = [
  {
    id: "issue",
    question: "What is your biggest energy issue?",
    options: ["Fuel Cost", "Unreliable Electricity", "Both"],
  },
  {
    id: "buildingType",
    question: "What type of building?",
    options: ["Home", "Business", "Farm", "Estate"],
  },
  {
    id: "monthlySpend",
    question: "How much do you spend monthly on fuel or electricity?",
    options: [
      "Under \u20a650k",
      "\u20a650k\u2013\u20a6150k",
      "\u20a6150k\u2013\u20a6300k",
      "Over \u20a6300k",
    ],
  },
  {
    id: "currentSetup",
    question: "What is your current energy setup?",
    options: ["Generator", "Grid Only", "Inverter + Battery", "None"],
  },
  {
    id: "budget",
    question: "What is your budget for a new energy solution?",
    options: [
      "Under \u20a6500k",
      "\u20a6500k\u2013\u20a61.5m",
      "\u20a61.5m\u2013\u20a63m",
      "Over \u20a63m",
    ],
  },
] as const;

export default function IntakeForm({
  onComplete,
  onBack,
  initialStep = 0,
}: IntakeFormProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);

  const step = steps[currentStep];
  const selected = answers[step.id];
  const isLast = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  function selectOption(option: string) {
    setAnswers((prev) => ({ ...prev, [step.id]: option }));
  }

  function handleNext() {
    if (!selected) return;
    if (isLast) {
      onComplete(answers as unknown as UserInputs);
      return;
    }
    setDirection(1);
    setCurrentStep((prev) => prev + 1);
  }

  function handleBack() {
    if (currentStep === 0) {
      onBack();
      return;
    }
    setDirection(-1);
    setCurrentStep((prev) => prev - 1);
  }

  return (
    <section
      id="intake-form"
      className="min-h-screen bg-secondary flex items-center justify-center px-4 sm:px-6 py-16"
    >
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-xs text-muted-foreground">
              {Math.round(progress)}% complete
            </span>
          </div>
          <Progress
            value={progress}
            className="h-2"
            data-ocid="form.loading_state"
          />
        </div>

        {/* Card */}
        <div
          className="bg-card rounded-2xl shadow-card border border-border p-8"
          data-ocid="form.panel"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
                {step.question}
              </h2>

              <div className="flex flex-col gap-3">
                {step.options.map((option) => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => selectOption(option)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 text-sm font-medium transition-all ${
                      selected === option
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-background text-foreground hover:border-primary/40"
                    }`}
                    data-ocid={`form.${step.id}.button`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="gap-2 text-muted-foreground"
              data-ocid="form.cancel_button"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!selected}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl gap-2 px-6 disabled:opacity-40"
              data-ocid="form.submit_button"
            >
              {isLast ? "Get My Recommendation" : "Next"}
              {!isLast && <ArrowRight className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
