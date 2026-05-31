import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import logo from "@/assets/exage-logo-white.png";
const Footer = () => {
  return <footer className="border-t border-border/50 bg-muted/10 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <Link to="/" className="flex items-center mb-4 group relative">
              <img src={logo} alt="EXAGE" className="h-8 w-auto transition-all duration-300 group-hover:scale-105 group-hover:brightness-110 relative z-10" />
              <div className="absolute inset-0 blur-2xl bg-gradient-primary opacity-0 group-hover:opacity-40 transition-opacity duration-300 animate-pulse-glow" />
            </Link>
            <p className="leading-relaxed text-xs text-slate-300 font-sans">
              Modernizing Banks, Accelerating Intelligence, Empowering Growth
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">Contact</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:info@exage.com" className="hover:text-primary transition-colors">info@exagesi.ca</a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 Exage. All rights reserved.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;