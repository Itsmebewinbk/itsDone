import { Link } from 'react-router-dom';
import siteData from '@/data/site.json';
import contactData from '@/data/contact.json';

export default function Footer() {
  return (
    <footer className="border-t border-border/30 bg-card/40 backdrop-blur-lg">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary" />
              </div>
              <span className="font-heading text-xl font-bold">{siteData.companyName}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {siteData.description}
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-foreground">Navigation</h4>
            <div className="flex flex-col gap-2">
              {siteData.navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-foreground">Offices</h4>
            <div className="flex flex-col gap-4">
              {contactData.locations.map((loc) => (
                <div key={loc.country}>
                  <p className="text-sm font-medium text-foreground">{loc.flag} {loc.country}</p>
                  <p className="text-xs text-muted-foreground">{loc.email}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteData.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
