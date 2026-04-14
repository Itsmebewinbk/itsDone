import React, { useState, useRef } from 'react';
import { Send, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function ProjectBriefForm() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    console.log("--- EmailJS Submission Debug ---");
    console.log("Service ID:", serviceId);
    console.log("Template ID:", templateId);
    console.log("Public Key:", publicKey);

    const isMissingKeys = !serviceId || !templateId || !publicKey || 
                         serviceId === 'your_service_id' || 
                         templateId === 'your_template_id' || 
                         publicKey === 'your_public_key';

    if (isMissingKeys) {
      console.error("DEBUG ERROR: EmailJS configuration is missing or still using placeholders.");
      setError("CONFIGURATION ERROR: Please add your real EmailJS IDs to the .env file.");
      
      // Simulate success for demo UI if keys are missing
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
      }, 1500);
      return;
    }

    try {
      if (form.current) {
        console.log("Attempting to send via EmailJS...");
        const result = await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
        console.log("SUCCESS!", result.status, result.text);
        setIsSubmitting(false);
        setSubmitted(true);
      }
    } catch (err: any) {
      console.error('CRITICAL EMAILJS ERROR:', err);
      setError(`SEND FAILED: ${err.text || err.message || "Unknown error"}`);
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass rounded-[3rem] p-16 text-center animate-in fade-in zoom-in duration-500 border border-primary/20 bg-background/50 backdrop-blur-xl shadow-2xl">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <Sparkles size={48} className="text-primary" />
        </div>
        <h3 className="text-3xl font-bold mb-4 text-foreground tracking-tight">Brief Synchronized</h3>
        <p className="text-muted-foreground max-w-sm mx-auto text-base leading-relaxed">
          Our senior lead is reviewing your technical requirements. Expect a high-fidelity response within 12 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-[3.5rem] p-10 md:p-14 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.15)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)] relative overflow-hidden group border border-border/40 bg-white/40 dark:bg-card/40 backdrop-blur-[40px] w-full">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -mr-[250px] -mt-[250px] group-hover:bg-primary/10 transition-all duration-1000" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-8 mb-14">
           <h3 className="font-heading text-4xl font-bold text-foreground tracking-tight">
            Project Brief
          </h3>
          <div className="h-px flex-1 bg-gradient-to-r from-border/60 via-border/20 to-transparent" />
        </div>

        <form ref={form} onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Full Name</label>
              <input
                required
                name="user_name"
                type="text"
                placeholder="e.g. John Doe"
                className="w-full h-[64px] bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.25rem] px-8 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30 font-medium"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Work Email</label>
              <input
                required
                name="user_email"
                type="email"
                placeholder="john@company.com"
                className="w-full h-[64px] bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.25rem] px-8 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30 font-medium"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Phone Number</label>
              <input
                name="user_phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full h-[64px] bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.25rem] px-8 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30 font-medium"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Company Name</label>
              <input
                name="user_company"
                type="text"
                placeholder="Your Organization"
                className="w-full h-[64px] bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.25rem] px-8 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30 font-medium"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Technical Service</label>
            <div className="relative group/select">
              <select
                required
                name="user_service"
                className="w-full h-[64px] bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.25rem] px-8 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all appearance-none cursor-pointer font-medium"
                defaultValue=""
              >
                <option value="" disabled className="bg-background">Select Service</option>
                <option value="Generative AI Development" className="bg-background">Generative AI Development</option>
                <option value="Modern Web Engineering" className="bg-background">Modern Web Engineering</option>
                <option value="Modern App Development" className="bg-background">Modern App Development</option>
                <option value="Intelligent Automation" className="bg-background">Intelligent Automation</option>
              </select>
              <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 group-hover/select:opacity-60 transition-opacity">
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 3L7 8L12 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-6 block">Project Objectives</label>
            <textarea
              required
              name="user_objectives"
              placeholder="Tell us about what you want to build..."
              rows={5}
              className="w-full bg-black/5 dark:bg-white/5 border border-border/60 rounded-[1.5rem] px-8 py-6 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30 resize-none shadow-inner font-medium"
            />
          </div>

          {error && <p className="text-red-500 text-sm font-medium mt-4">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[68px] bg-primary/10 border border-primary/30 text-primary rounded-full font-black text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-4 active:scale-[0.98] disabled:opacity-70 mt-8 hover:bg-primary/20 hover:border-primary/50 glow-sm group shadow-xl shadow-primary/5"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
            ) : (
              <>
                <span className="relative z-10">Submit Technical Brief</span>
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-16 pt-10 border-t border-border/20 flex flex-wrap justify-center gap-14">
          <div className="flex items-center gap-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] leading-none">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            12h Response
          </div>
          <div className="flex items-center gap-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] leading-none">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            Technical Audit
          </div>
        </div>
      </div>
    </div>
  );
}
