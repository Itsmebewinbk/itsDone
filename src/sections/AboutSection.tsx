import AnimatedSection from '@/components/AnimatedSection';
import siteData from '@/data/site.json';

export default function AboutSection() {
  const { about } = siteData;

  return (
    <section className="section-padding relative">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Who We Are</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {about.mission}
          </p>
        </AnimatedSection>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {about.stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-gradient mb-1">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-xs md:text-sm">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Values */}
        <AnimatedSection className="mb-8">
          <h3 className="font-heading text-2xl font-bold text-center mb-10 text-foreground">Our Values</h3>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {about.values.map((val, i) => (
            <AnimatedSection key={val.title} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 hover:glow-sm transition-shadow duration-500">
                <h4 className="font-heading text-lg font-semibold mb-2 text-foreground">{val.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{val.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
