import { Eye, ShieldCheck, Users } from "lucide-react";
import { motion } from "motion/react";

const trustPoints = [
  {
    icon: Eye,
    title: "Transparent Advice",
    text: "No commissions, no hidden agendas. Our recommendations are based purely on your needs.",
  },
  {
    icon: ShieldCheck,
    title: "Vetted Providers",
    text: "Every provider in our network is thoroughly screened for quality, reliability, and fair pricing.",
  },
  {
    icon: Users,
    title: "No Pressure",
    text: "We give you the information and connections. The final decision is always yours.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-secondary border border-border rounded-full px-5 py-2 mb-8">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              We don't install. We help you choose right.
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Built on trust and transparency
          </h2>
          <p className="text-base text-muted-foreground mb-12 max-w-xl mx-auto">
            Futurewave is an independent advisory platform. We have no financial
            incentive to push any particular product or provider.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8">
          {trustPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mb-4">
                <point.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
