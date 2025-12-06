import { Search, User, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import logo from "@/assets/korakari_logo.png";

const Navigation = () => {
  return (
    <nav className="bg-background border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={logo} 
              alt="Korakari Logo - Timeless Fashion" 
              className="h-16 w-auto"
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              Kolhapuri Chappal <ChevronDown className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              Kolhapuri Shoes (Bantu) <ChevronDown className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              Jutti <ChevronDown className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
              Clearance Sale <ChevronDown className="h-4 w-4" />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              Our Story
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              Contact Us
            </button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm">
              🇮🇳 <span>INR</span> <ChevronDown className="h-3 w-3" />
            </button>
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
