import { Mail, Phone, MapPin, Globe, Shield, Zap } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import ProjectBriefForm from '@/components/ProjectBriefForm';
import contactData from '@/data/contact.json';

export default function ContactSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="contact">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <AnimatedSection className="space-y-12">
            <div>
              <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Let's Build Something <br />
                <span className="text-gradient">Extraordinary</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
                Connect with our senior engineering team to discuss your project requirements, technical architecture, and scalability goals.
              </p>
            </div>

            <div className="space-y-8">
              {contactData.locations.map((loc) => (
                <div key={loc.country} className="flex gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-500 border border-white/5">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-foreground mb-1">
                      {loc.city}, {loc.country}
                    </h4>
                    <p className="text-muted-foreground text-sm max-w-[200px] leading-relaxed mb-4">
                      {loc.address || "Innovation Hub, Tech District, 682030"}
                    </p>
                    <div className="space-y-2">
                       <a href={`mailto:${loc.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Mail size={14} /> {loc.email}
                      </a>
                      <a href={`tel:${loc.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Phone size={14} /> {loc.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-border/30 flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">99.9%</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Uptime SLA</span>
              </div>
              <div className="w-px h-10 bg-border/50" />
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">ISO</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Security Compliant</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <ProjectBriefForm />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
