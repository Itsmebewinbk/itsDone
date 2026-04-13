import { Check, ArrowRight } from 'lucide-react';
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Featured pricing */}
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass rounded-2xl p-8 relative overflow-hidden glow-md"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              <div className="mb-6">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">Most Popular</span>
                <h3 className="font-heading text-2xl font-bold mt-2 text-foreground">{featured.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{featured.description}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-heading text-5xl font-bold text-foreground">{featured.currency}{featured.price.toLocaleString()}</span>
                <span className="text-muted-foreground text-sm">/{featured.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {featured.features.map((feat) => (
                  <li key={feat.text} className="flex items-center gap-3 text-sm text-foreground/80">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-primary" />
                    </div>
                    {feat.text}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </AnimatedSection>

          {/* Enterprise */}
          <AnimatedSection delay={0.15}>
            <div className="glass rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <div className="w-6 h-6 rounded-full bg-accent/40 animate-pulse-glow" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">{enterprise.title}</h3>
              <p className="text-muted-foreground text-sm max-w-xs mb-8">
                {enterprise.description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-border/50 text-foreground font-medium text-sm hover:bg-muted/50 transition-colors"
              >
                {enterprise.cta}
                <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
