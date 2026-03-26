import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";

const providers = [
  {
    name: "SunPower NG",
    tier: "Mid",
    description:
      "Specializes in residential solar installs across Lagos and Abuja. Fast deployment, 2-year warranty.",
    score: 4.7,
    whatsapp: "https://wa.me/2348000000001",
  },
  {
    name: "GreenGrid Solutions",
    tier: "Budget",
    description:
      "Affordable solar backup systems for homes and small businesses. Great entry-level option.",
    score: 4.2,
    whatsapp: "https://wa.me/2348000000002",
  },
  {
    name: "EcoVolt Africa",
    tier: "Premium",
    description:
      "Full off-grid and commercial solar solutions with premium components and 5-year support.",
    score: 4.9,
    whatsapp: "https://wa.me/2348000000003",
  },
];

const tierBadge: Record<string, string> = {
  Budget: "bg-accent text-accent-foreground",
  Mid: "bg-secondary text-secondary-foreground border border-border",
  Premium: "bg-primary text-primary-foreground",
};

export default function ProvidersView() {
  return (
    <section className="min-h-screen bg-secondary flex items-center justify-center px-4 sm:px-6 py-16">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Provider Matching
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Trusted Providers Near You
          </h1>
          <p className="text-base text-muted-foreground mb-8">
            Connect with one of our verified energy providers to get started.
          </p>

          <div className="flex flex-col gap-5" data-ocid="providers.list">
            {providers.map((provider, i) => (
              <motion.div
                key={provider.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card rounded-2xl shadow-card border border-border p-6"
                data-ocid={`providers.item.${i + 1}`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-bold text-foreground text-lg">
                      {provider.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        className={`text-xs rounded-full px-2.5 py-0.5 font-semibold ${
                          tierBadge[provider.tier]
                        }`}
                      >
                        {provider.tier}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        {provider.score}/5
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {provider.description}
                </p>

                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl gap-2"
                  data-ocid={`providers.connect_button.${i + 1}`}
                >
                  <a
                    href={provider.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Connect Me
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 justify-center text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Futurewave only partners with vetted, verified providers.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
