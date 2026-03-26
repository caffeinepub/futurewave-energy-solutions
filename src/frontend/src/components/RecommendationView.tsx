import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import type { Recommendation } from "../recommendationEngine";

interface RecommendationViewProps {
  recommendation: Recommendation;
  onContinue: () => void;
  onBack: () => void;
}

const tierColors: Record<string, string> = {
  budget: "bg-accent text-accent-foreground",
  mid: "bg-secondary text-secondary-foreground",
  premium: "bg-primary text-primary-foreground",
};

export default function RecommendationView({
  recommendation,
  onContinue,
  onBack,
}: RecommendationViewProps) {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center px-4 sm:px-6 py-16">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Your Recommendation
          </span>

          <div
            className="mt-4 bg-card rounded-2xl shadow-card border border-border p-8 sm:p-10"
            data-ocid="recommendation.panel"
          >
            {/* Tier badge */}
            <div className="flex items-center gap-3 mb-6">
              <Badge
                className={`capitalize rounded-full px-3 py-1 text-xs font-semibold ${tierColors[recommendation.tier]}`}
              >
                {recommendation.tier} tier
              </Badge>
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Best match for you
              </span>
            </div>

            {/* Solution name */}
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              {recommendation.solution}
            </h1>

            {/* Explanation */}
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              {recommendation.explanation}
            </p>

            {/* Price range */}
            <div className="bg-secondary rounded-xl p-5 mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  Estimated Cost Range
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {recommendation.priceRange}
                </p>
              </div>
              <div className="text-xs text-muted-foreground text-right max-w-[160px]">
                Prices vary based on your location and final system spec.
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={onBack}
                variant="outline"
                className="gap-2 rounded-xl border-border"
                data-ocid="recommendation.cancel_button"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                onClick={onContinue}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl gap-2 py-5"
                data-ocid="recommendation.primary_button"
              >
                Get Connected to a Provider
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
