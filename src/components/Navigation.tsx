import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, User, Home, Image } from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 glass-strong border-b border-primary/30">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 hover-glow">
          <Sparkles className="h-6 w-6 text-primary animate-glow" />
          <span className="text-xl font-bold neon-text">Travelfree</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link 
            to="/browse" 
            className={`flex items-center gap-2 text-sm font-medium transition-all hover-glow ${
              isActive("/browse") ? "text-primary neon-text" : "text-foreground/70"
            }`}
          >
            <Home className="h-4 w-4" />
            Browse Stays
          </Link>
          <Link 
            to="/community" 
            className={`flex items-center gap-2 text-sm font-medium transition-all hover-glow ${
              isActive("/community") ? "text-primary neon-text" : "text-foreground/70"
            }`}
          >
            <Image className="h-4 w-4" />
            Community
          </Link>
        </div>
        
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm" className="hover-glow">Login</Button>
          </Link>
          <Link to="/signup">
            <Button size="sm" className="bg-primary hover:bg-primary/90 neon-border hover-glow">Sign Up</Button>
          </Link>
          <Link to="/profile">
            <Button variant="ghost" size="icon" className="hover-glow">
              <User className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
