import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, MessageSquare } from 'lucide-react';
import siteData from '@/data/site.json';
import contactData from '@/data/contact.json';
import DbotMascot from './DbotMascot';

export default function Footer() {
  return (
    <footer className="border-t border-border/30 bg-background transition-colors duration-700">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info & Newsletter */}
          <div className="col-span-1 md:col-span-1.5">
            <div className="flex items-center gap-0 mb-6 group">
              <span className="font-heading text-xl font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                {siteData.brandParts.prefix}
              </span>
              <DbotMascot size={40} animate={true} className="-mr-3" />
              <span className="font-heading text-xl font-bold text-foreground">
                {siteData.brandParts.suffix}
              </span>
            </div>
            
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
              {siteData.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/10 transition-all border border-white/5">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/10 transition-all border border-white/5">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/10 transition-all border border-white/5">
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-xs font-black mb-8 text-foreground uppercase tracking-[0.2em]">Expertise</h4>
            <div className="flex flex-col gap-4">
              <Link to="/services" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest">GENERATIVE AI</Link>
              <Link to="/services" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest">WEB ENGINEERING</Link>
              <Link to="/services" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest">APP DEVELOPMENT</Link>
              <Link to="/services" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest">INTELLIGENT AUTOMATION</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-6 text-foreground uppercase tracking-wider">Company</h4>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link to="/projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projects</Link>
              <Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-6 text-foreground uppercase tracking-wider">Contact</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="mt-1 text-primary"><Mail size={16} /></div>
                <div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Kakkanad, Ernakulam<br />
                    Kerala, IN 682030
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-primary"><MessageSquare size={16} /></div>
                <p className="text-sm text-muted-foreground">+91 9567138175</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-primary"><Mail size={16} /></div>
                <p className="text-sm text-muted-foreground">bewinbabu1998@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/10">
          <p className="text-center text-[11px] text-muted-foreground/50 tracking-widest uppercase">
            © {new Date().getFullYear()} {siteData.companyName}. SECURING DIGITAL FUTURES.
          </p>
        </div>
      </div>
    </footer>
  );
}
