import { BarChart2, ClipboardList, UserCheck } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us your energy needs",
    text: "Answer 5 quick questions about your building, usage, and budget. No technical knowledge required.",
  },
  {
    number: "02",
    icon: BarChart2,
    title: "Get a recommendation + cost",
    text: "We analyse your inputs and suggest the best energy solution with a clear estimated price range.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Match with a trusted provider",
    text: "We connect you with vetted, verified local providers who can install your chosen system.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            3 Steps to Clean Energy
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-border">
                  {step.number}
                </span>
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <step.icon className="w-5 h-5 text-accent-foreground" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
