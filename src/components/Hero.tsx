import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/friends-sports-field.png";

const Hero = () => {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-hero opacity-50 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="animate-fade-in">

          {/* Tagline */}
          <div className="flex items-center justify-center gap-2 mb-6 animate-slide-up">
            <Globe size={24} className="text-warm-orange" />
            <p className="text-xl md:text-2xl font-medium text-white/90">
              {t('hero.tagline')}
            </p>
          </div>

          {/* Main Headline */}
          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up leading-tight">
            {t('hero.title1')}
            <span className="block bg-gradient-to-r from-warm-orange to-white bg-clip-text text-transparent">
              {t('hero.title2')}
            </span>
            {t('hero.title3')}
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 animate-slide-up">
            {t('hero.subtitle')}
          </p>

          {/* CTA Button */}
          <div className="flex justify-center items-center animate-slide-up">
            <Button 
              size="lg" 
              className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm text-lg px-8 py-4 transition-all duration-300 hover:scale-105"
            >
              {t('hero.startJourney')}
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fade-in">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-warm-orange mb-2">100+</div>
              <div className="text-white/80">{t('hero.stat1')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-warm-orange mb-2">#1</div>
              <div className="text-white/80">{t('hero.stat2')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-warm-orange mb-2">5+</div>
              <div className="text-white/80">{t('hero.stat3')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-warm-orange/20 rounded-full animate-float hidden lg:block" style={{animationDelay: '2s'}} />
    </section>
  );
};

export default Hero;