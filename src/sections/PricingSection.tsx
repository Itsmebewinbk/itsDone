import { Check, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from '@/components/AnimatedSection';
import pricingData from '@/data/pricing.json';

export default function PricingSection() {
  const { featured, enterprise } = pricingData;

  return (
    <section className="section-padding relative">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">{pricingData.headline}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {pricingData.subheadline}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* Featured Plan */}
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="glass rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden h-full flex flex-col border-primary/20 shadow-2xl shadow-primary/5"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent" />
              
              <div className="mb-10">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  Elite Standard
                </span>
                <h3 className="font-heading text-3xl font-bold text-foreground mb-2">{featured.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{featured.description}</p>
              </div>

              <div className="mb-12">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-foreground">
                    {featured.currency}{featured.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground text-xs uppercase tracking-[0.2em] font-black">All-In</span>
                </div>
                {featured.conversions && (
                  <div className="flex gap-6 mt-4 text-[10px] font-extrabold text-muted-foreground/50 uppercase tracking-[0.25em]">
                    <span className="flex items-center gap-2">
                       ${featured.conversions.usd} USD
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-border mt-1" />
                    <span className="flex items-center gap-2">
                       {featured.conversions.aed} AED
                    </span>
                  </div>
                )}
              </div>

              <ul className="space-y-4 mb-12 flex-grow">
                {featured.features.map((feat) => (
                  <li key={feat.text} className={`flex items-start gap-4 text-sm font-medium ${feat.included ? 'text-foreground/90' : 'text-muted-foreground/40'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${feat.included ? 'bg-primary/10' : 'bg-muted/10'}`}>
                      <Check size={14} className={feat.included ? 'text-primary' : 'text-muted-foreground/30'} strokeWidth={3} />
                    </div>
                    <span className="leading-tight">{feat.text}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full gap-3 px-8 py-4 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 glow-sm"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </AnimatedSection>

          {/* Enterprise Block */}
          <AnimatedSection delay={0.15}>
            <div className="glass rounded-[2.5rem] p-10 md:p-14 h-full flex flex-col justify-center items-center text-center border-dashed border-border/60">
              <div className="w-20 h-20 rounded-3xl bg-accent/10 flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full scale-75 animate-pulse" />
                <Zap size={32} className="text-accent relative z-10" />
              </div>
              <h3 className="font-heading text-3xl font-bold mb-4 text-foreground">{enterprise.title}</h3>
              <p className="text-muted-foreground text-sm max-w-xs mb-10 leading-relaxed font-medium">
                {enterprise.description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-foreground/5 border border-foreground/10 text-foreground font-bold text-xs uppercase tracking-[0.2em] hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300"
              >
                {enterprise.cta}
                <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
