import { Globe, Smartphone, Zap, BrainCircuit, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import servicesData from '@/data/services.json';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={32} />,
  Smartphone: <Smartphone size={32} />,
  Zap: <Zap size={32} />,
  BrainCircuit: <BrainCircuit size={32} />,
  Code2: <Code2 size={32} />,
};

export default function ServicesSection() {
  return (
    <section className="section-padding relative">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-20">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">{servicesData.headline}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            {servicesData.subheadline}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.services.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.01 }}
                className="glass rounded-[2rem] p-10 h-full group hover:glow-md transition-all duration-500 border border-border/40 bg-white/40 dark:bg-card/40 flex flex-col"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary/20 group-hover:rotate-12 transition-all duration-500">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4 text-foreground tracking-tight">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <ul className="space-y-3 pt-6 border-t border-border/20">
                  {service.features.map((feat) => (
                    <li key={feat} className="text-[11px] font-bold text-muted-foreground/80 flex items-center gap-3 uppercase tracking-wider">
                      <div className="w-2 h-2 rounded-full border-2 border-primary/50" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
