import { Helmet } from 'react-helmet-async';
import CountdownTimer from '@/components/CountdownTimer';
import ImageCarousel from '@/components/ImageCarousel';
import ColorBubbles from '@/components/ColorBubbles';
import WeddingDetails from '@/components/WeddingDetails';
import UploadSection from '@/components/UploadSection';
import FamilyNames from '@/components/FamilyNames';
import { Heart, Calendar } from 'lucide-react';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Mexy & Mirian Wedding | January 17, 2026</title>
        <meta name="description" content="Celebrate the wedding of Mexy Emeka and Mirian Ifechukwu. January 17, 2026 at Our Lady Seat of Wisdom Catholic Church, Lagos." />
      </Helmet>
      
      <div className="min-h-screen bg-background overflow-hidden">
        {/* Hero Section with Image Carousel */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
          <ImageCarousel />
          
          <div className="relative z-20 text-center space-y-8 max-w-5xl mx-auto">
            {/* Decorative Element */}
            <div className="flex items-center justify-center gap-4 animate-fade-in">
              <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-gold" />
              <span className="font-display text-gold text-lg md:text-xl italic">We're Getting Married</span>
              <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-gold" />
            </div>
            
            {/* Couple Names */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                <span className="text-burgundy">Mexy</span>
                <span className="text-gold mx-2 md:mx-4">&</span>
                <span className="text-navy">Mirian</span>
              </h1>
              <p className="font-display text-xl md:text-2xl text-muted-foreground italic">
                Emeka & Ifechukwu
              </p>
            </div>
            
            {/* Wedding Date */}
            <div className="flex items-center justify-center gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Calendar className="w-5 h-5 text-gold" />
              <p className="font-heading text-xl md:text-2xl text-foreground">
                January 17<sup>th</sup>, 2026
              </p>
            </div>
            
            {/* Countdown Timer */}
            <div className="pt-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <CountdownTimer />
            </div>
          </div>
        
        </section>

        {/* Family Names Section */}
        <section className="py-16 md:py-24 px-4 bg-cream/50">
          <div className="max-w-5xl mx-auto">
            <FamilyNames />
          </div>
        </section>

        {/* Wedding Details Section */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground">
                Wedding Details
              </h2>
              <p className="font-display text-lg text-muted-foreground italic max-w-xl mx-auto">
                Join us as we celebrate our love
              </p>
            </div>
            
            <WeddingDetails />
          </div>
        </section>

        {/* Color of the Day Section */}
        <section className="py-16 md:py-24 px-4 bg-cream/50">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground">
                Colours of the Day
              </h2>
              <p className="font-display text-lg text-muted-foreground italic">
                Please dress in our wedding colours
              </p>
            </div>
            
            <ColorBubbles />
          </div>
        </section>

        {/* Share Memories Section */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground">
                Share Your Memories
              </h2>
              <p className="font-display text-lg text-muted-foreground italic max-w-xl mx-auto">
                Help us collect beautiful moments and stories from our journey together
              </p>
            </div>
            
            <UploadSection />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-border bg-cream/30">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex items-center justify-center gap-3">
              <Heart className="w-6 h-6 text-burgundy animate-pulse" fill="currentColor" />
            </div>
            <p className="font-heading text-2xl md:text-3xl text-foreground">
              Mexy & Mirian
            </p>
            <p className="font-display text-muted-foreground italic">
              January 17, 2026 • Lagos, Nigeria
            </p>
            <div className="flex items-center justify-center gap-2 pt-4">
              <span className="font-body text-sm text-muted-foreground">
                Made with love by Chi
              </span>
              <Heart className="w-4 h-4 text-gold" fill="currentColor" />
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;
