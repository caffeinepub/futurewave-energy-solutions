import { AlertTriangle, Fuel, HelpCircle, Zap } from "lucide-react";
import { motion } from "motion/react";

const problems = [
  {
    icon: Zap,
    title: "Unreliable Electricity",
    text: "Constant outages disrupt homes and businesses, forcing costly workarounds.",
  },
  {
    icon: Fuel,
    title: "Expensive Fuel",
    text: "Generator fuel costs eat into budgets every single month with no end in sight.",
  },
  {
    icon: HelpCircle,
    title: "Too Many Options",
    text: "Solar, hybrid, biogas, inverters — the choices are overwhelming and confusing.",
  },
  {
    icon: AlertTriangle,
    title: "Costly Mistakes",
    text: "Wrong energy investments waste hundreds of thousands on unsuitable systems.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              The Challenge
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Energy decisions are
              <br />
              hard and costly
            </h2>
          </motion.div>

          {/* Right — problem items */}
          <div className="grid sm:grid-cols-2 gap-6">
            {problems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
