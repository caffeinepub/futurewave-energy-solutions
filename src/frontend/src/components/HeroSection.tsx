import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onCTA: () => void;
}

export default function HeroSection({ onCTA }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Mint gradient bg panel for left column on desktop */}
      <div className="absolute inset-0 lg:w-1/2 bg-secondary" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 min-h-[600px] items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="py-16 lg:py-24 pr-0 lg:pr-12"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Clean Energy Decisions Made Simple
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-foreground leading-[1.1] mb-6">
              Stop Guessing Your
              <br />
              <span className="text-primary">Energy Solution</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              We help you choose the right solar or clean energy setup — and
              connect you with trusted providers.
            </p>
            <Button
              onClick={onCTA}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-semibold px-8 py-6 gap-2"
              data-ocid="hero.primary_button"
            >
              Get My Energy Recommendation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>

          {/* Right column — image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="hidden lg:flex items-end justify-end h-full pt-8"
          >
            <img
              src="/assets/generated/solar-house-hero.dim_800x600.jpg"
              alt="Modern home with solar panels"
              className="w-full max-w-lg rounded-tl-3xl rounded-tr-3xl object-cover shadow-card"
              style={{ maxHeight: 500 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
