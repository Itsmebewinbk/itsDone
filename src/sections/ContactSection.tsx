import { Mail, Phone, MapPin } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import contactData from '@/data/contact.json';

export default function ContactSection() {
  return (
    <section className="section-padding relative">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">{contactData.headline}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {contactData.subheadline}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {contactData.locations.map((loc, i) => (
            <AnimatedSection key={loc.country} delay={i * 0.15}>
              <div className="glass rounded-2xl p-8 hover:glow-sm transition-shadow duration-500">
                <div className="text-4xl mb-4">{loc.flag}</div>
                <h3 className="font-heading text-xl font-semibold mb-1 text-foreground">
                  {loc.country}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">{loc.city}</p>

                <div className="space-y-4">
                  <a
                    href={`tel:${loc.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone size={16} className="text-primary" />
                    </div>
                    {loc.phone}
                  </a>
                  <a
                    href={`mailto:${loc.email}`}
                    className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail size={16} className="text-primary" />
                    </div>
                    {loc.email}
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
