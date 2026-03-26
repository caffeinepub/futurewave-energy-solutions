import { useRef, useState } from "react";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import IntakeForm from "./components/IntakeForm";
import Nav from "./components/Nav";
import ProblemSection from "./components/ProblemSection";
import ProvidersView from "./components/ProvidersView";
import RecommendationView from "./components/RecommendationView";
import TrustSection from "./components/TrustSection";
import { getRecommendation } from "./recommendationEngine";
import type { Recommendation, UserInputs } from "./recommendationEngine";

type View = "landing" | "form" | "recommendation" | "providers";

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null,
  );
  const formRef = useRef<HTMLDivElement>(null);

  function goToForm() {
    setView("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFormComplete(inputs: UserInputs) {
    const rec = getRecommendation(inputs);
    setRecommendation(rec);
    setView("recommendation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToProviders() {
    setView("providers");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToLanding() {
    setView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToForm() {
    setView("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div ref={formRef} className="min-h-screen bg-background">
      <Nav onCTA={goToForm} />

      {view === "landing" && (
        <main>
          <HeroSection onCTA={goToForm} />
          <ProblemSection />
          <HowItWorksSection />
          <TrustSection />
          <Footer />
        </main>
      )}

      {view === "form" && (
        <IntakeForm onComplete={handleFormComplete} onBack={backToLanding} />
      )}

      {view === "recommendation" && recommendation && (
        <RecommendationView
          recommendation={recommendation}
          onContinue={goToProviders}
          onBack={backToForm}
        />
      )}

      {view === "providers" && <ProvidersView />}
    </div>
  );
}
