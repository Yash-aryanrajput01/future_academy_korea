import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navigationItems = [
    { label: t('nav.about'), href: "#about" },
    { label: t('nav.services'), href: "#services" },
    { label: t('nav.bengaluru'), href: "#bengaluru" },
    { label: t('nav.contact'), href: "#contact" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4">
      <div className="container mx-auto px-6">
        <div className="bg-white/95 backdrop-blur-sm border border-border rounded-2xl shadow-lg">
          <div className="flex items-center justify-between h-16 px-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src="/Logo.jpg" 
                  alt="FUTURE ACADEMY Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-foreground">FUTURE ACADEMY</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-foreground hover:text-education-blue transition-colors duration-200 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Language Toggle & CTA Button - Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === 'en' ? 'ko' : 'en')}
                className="border-border hover:bg-accent"
              >
                <Globe size={16} className="mr-2" />
                {language === 'en' ? '한국어' : 'English'}
              </Button>
              <Button 
                onClick={() => scrollToSection('#contact')}
                className="bg-gradient-primary hover:opacity-90 text-white transition-all duration-300 hover:scale-105"
              >
                {t('nav.getStarted')}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-education-blue transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border bg-white/95 backdrop-blur-sm rounded-b-2xl">
              <div className="flex flex-col space-y-4 px-6">
                {navigationItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="text-left text-foreground hover:text-education-blue transition-colors duration-200 font-medium py-2"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="flex flex-col gap-3 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => setLanguage(language === 'en' ? 'ko' : 'en')}
                    className="border-border hover:bg-accent w-full"
                  >
                    <Globe size={16} className="mr-2" />
                    {language === 'en' ? '한국어' : 'English'}
                  </Button>
                  <Button 
                    onClick={() => scrollToSection('#contact')}
                    className="bg-gradient-primary hover:opacity-90 text-white w-full"
                  >
                    {t('nav.getStarted')}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;