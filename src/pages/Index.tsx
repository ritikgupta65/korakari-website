import { ArrowRight, HandHeart, Award, Tag, Footprints, Heart } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navigation from "@/components/Navigation";
import CategoryCard from "@/components/CategoryCard";
import FeatureIcon from "@/components/FeatureIcon";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import mensJutti from "@/assets/mens-jutti.jpg";
import feedback1 from "@/assets/customer-feedback-1.jpg";
import feedback2 from "@/assets/customer-feedback-2.jpg";
import feedback3 from "@/assets/customer-feedback-3.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navigation />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-amber-50 to-red-50 overflow-hidden">
        <div className="container mx-auto px-4 py-16">
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 opacity-60">
              <svg viewBox="0 0 100 100" className="text-red-600">
                <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.3"/>
              </svg>
            </div>
            
            <div className="text-center py-12">
              <h1 className="text-5xl md:text-7xl font-bold text-brand-navy mb-4">
                DIWALI
              </h1>
              <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#a8174a' }}>
                BIGGEST SALE
              </h2>
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className="text-2xl md:text-3xl font-semibold text-brand-navy">UP TO</span>
                <span className="text-5xl md:text-7xl font-bold text-brand-navy">56%</span>
                <span className="text-2xl md:text-3xl font-semibold text-brand-navy">OFF</span>
              </div>
              <p className="text-xl text-brand-navy/80 mb-8">Explore Handcrafted Indian Heritage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard 
            title="Men's Kolhapuri"
            image="https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80"
          />
          <CategoryCard 
            title="Men's Jutti"
            image={mensJutti}
          />
          <CategoryCard 
            title="Men's Shoes"
            image="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
          />
          <CategoryCard 
            title="Women's Kolhapuri"
            image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80"
          />
          <CategoryCard 
            title="Women's Jutti"
            image="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80"
          />
          <CategoryCard 
            title="Women's Shoes"
            image="https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800&q=80"
          />
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-12">
            <FeatureIcon icon={HandHeart} title="Handmade with Love" />
            <FeatureIcon icon={Award} title="Genuine Leather" />
            <FeatureIcon icon={Tag} title="GI Product" />
            <FeatureIcon icon={Footprints} title="Artisanal Designs" />
            <FeatureIcon icon={Heart} title="Eco Friendly" />
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Korakari Bestsellers</h2>
          <Button variant="ghost" className="group">
            View all <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard 
            image="https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80"
            title="Authentic White - Men Wedding Chappal"
            price="₹ 1,249.00 INR"
            originalPrice="₹ 1,799.00 INR"
            discount="31%"
          />
          <ProductCard 
            image="https://images.unsplash.com/photo-1560769680-ba4b0b9abf7c?w=600&q=80"
            title="Jari Braids - Men Kolhapuri Chappal"
            price="₹ 1,249.00 INR"
            originalPrice="₹ 1,799.00 INR"
            discount="31%"
          />
          <ProductCard 
            image="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80"
            title="Vintage Tan - Men Kolhapuri Chappal"
            price="₹ 2,790.00 INR"
            originalPrice="₹ 3,699.00 INR"
            discount="25%"
          />
          <ProductCard 
            image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80"
            title="Seaweed - Kolhapuri Shoes (Bantu) for Women"
            price="₹ 1,949.00 INR"
            originalPrice="₹ 2,999.00 INR"
            discount="35%"
            soldOut
          />
        </div>
      </section>

      {/* Our Journey */}
      <section className="bg-brand-navy text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">OUR JOURNEY</h2>
              <p className="text-lg leading-relaxed mb-8 text-white/90">
                The More & Company was founded by Shri Satappa Dhondiram More in 1973, 
                with the aim of producing genuine Kolhapuri Leather Chappals in Mhalunge, 
                a village located in the Kolhapur district of Maharashtra, India.
              </p>
              <Button variant="secondary" size="lg">
                KNOW MORE
              </Button>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                alt="Our Journey"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Korakari */}
      <section className="bg-brand-cream py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Why Korakari ?</h2>
          <div className="max-w-6xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1603487742131-4160ec999306?w=1200&q=80"
              alt="Why Korakari - Product Features"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Customer Feedback */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Customer Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TestimonialCard 
            image={feedback1}
            text="Great service, fast shipping, and very reasonable prices for products of such good quality! Korakari is highly recommended."
          />
          <TestimonialCard 
            image={feedback2}
            text="Lovely products. Great price and fast delivery. No hassle shopping. I will definitely be coming back"
          />
          <TestimonialCard 
            image={feedback3}
            text="Korakari provides excellent service with impressive delivery time. I had no idea that orders could be delivered in such a short time. Products are also of good quality at a very reasonable price. I have received my products in good condition."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
