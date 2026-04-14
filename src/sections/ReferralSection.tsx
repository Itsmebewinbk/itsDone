import { ArrowRight, Gift, Users, Rocket, Wallet, Handshake, BadgeDollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from '@/components/AnimatedSection';
import referralData from '@/data/referral.json';

const stepIcons: Record<string, React.ReactNode> = {
  Handshake: <Handshake size={28} />,
  Rocket: <Rocket size={28} />,
  BadgeDollarSign: <BadgeDollarSign size={28} />,
  Users: <Users size={28} />,
  Wallet: <Wallet size={28} />,
};

export default function ReferralSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase glass border border-primary/20 text-primary mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Gift size={14} />
            {referralData.badgeText}
          </motion.span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">{referralData.headline}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {referralData.subheadline}
          </p>
        </AnimatedSection>

        {/* Commission highlight */}
        <AnimatedSection className="mb-16" delay={0.1}>
          <motion.div
            className="glass rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto glow-md relative overflow-hidden"
            whileHover={{ scale: 1.01 }}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
            <div className="font-heading text-7xl md:text-9xl font-bold text-gradient mb-2">
              {referralData.commissionRate}%
            </div>
            <div className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2">
              {referralData.commissionLabel}
            </div>
            <p className="text-muted-foreground text-sm">
              on every successful project you refer
            </p>
          </motion.div>
        </AnimatedSection>

        {/* How it works */}
        <AnimatedSection className="mb-16" delay={0.2}>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-center mb-12 text-foreground">
            {referralData.howItWorks.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {referralData.howItWorks.steps.map((step, i) => (
              <AnimatedSection key={step.step} delay={0.15 * i}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="glass rounded-2xl p-8 h-full text-center group hover:glow-sm transition-shadow duration-500 relative"
                >
                  {/* Step number */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                    {stepIcons[step.icon]}
                  </div>

                  <h4 className="font-heading text-lg font-semibold mb-3 text-foreground">
                    {step.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Benefits */}
        <AnimatedSection className="mb-16" delay={0.3}>
          <div className="glass rounded-2xl p-8 md:p-10 max-w-3xl mx-auto">
            <h3 className="font-heading text-xl font-semibold mb-6 text-foreground text-center">
              Why Partner With Us?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {referralData.benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 text-sm text-foreground/80"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  {benefit}
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center" delay={0.4}>
          <Link
            to={referralData.cta.link}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all duration-300 glow-sm"
          >
            {referralData.cta.text}
            <ArrowRight size={16} />
          </Link>
          <p className="text-xs text-muted-foreground mt-6 max-w-md mx-auto">
            {referralData.terms}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
