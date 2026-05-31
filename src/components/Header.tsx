import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import logo from "@/assets/exage-logo-white.png";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  return <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center group relative">
            <img src={logo} alt="EXAGE" className="h-8 w-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] group-hover:brightness-110 relative z-10" />
            <div className="absolute inset-0 blur-2xl bg-gradient-primary opacity-0 group-hover:opacity-40 transition-opacity duration-300 animate-pulse-glow" />
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/') ? 'text-primary' : 'text-foreground/80'}`}>
              Home
            </Link>
            <Link to="/services" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/services') ? 'text-primary' : 'text-foreground/80'}`}>
              Services
            </Link>
            <Link to="/contact" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/contact') ? 'text-primary' : 'text-foreground/80'}`}>Let's talk</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link to="/contact">
              <Button className="bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>;
};
export default Header;