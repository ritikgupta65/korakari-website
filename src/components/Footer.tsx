import { Facebook, Instagram, Youtube } from "lucide-react";
import { FaPinterest } from "react-icons/fa";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Footer = () => {
  return (
    <footer className="text-white" style={{ backgroundColor: '#203354' }}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Sign up for latest updates.</h3>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="E-mail" 
                className="bg-brand-navy border-white/20 text-white placeholder:text-white/60"
              />
              <Button variant="secondary" size="icon">
                →
              </Button>
            </div>
          </div>

          {/* Korakari Links */}
          <div>
            <h4 className="font-semibold mb-4">Korakari</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Search</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Blogs</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4">Information</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Refund Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Welcome */}
          <div>
            <h4 className="font-semibold mb-4">Welcome to Korakari</h4>
            <p className="text-white/80 leading-relaxed">
              Indulge in timeless elegance with our exquisite collection of luxury Kolhapuri chappals, 
              meticulously crafted with premium materials and artisanal expertise, elevating your style with every step
            </p>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white/80 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white/80 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white/80 transition-colors">
                <FaPinterest className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white/80 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-white/60 text-sm">
              © 2025, Korakari Timeless Fashion | Kolhapuri Chappals | Punjabi Jutties.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
