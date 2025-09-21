import { GraduationCap, Mail, Phone, MapPin, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const quickLinks = [
    { label: t('nav.about'), href: "#about" },
    { label: t('nav.services'), href: "#services" },
    { label: t('nav.bengaluru'), href: "#bengaluru" },
    { label: t('nav.contact'), href: "#contact" }
  ];

  const services = [
    t('services.admission'),
    t('services.cultural'),
    t('services.relocation'),
    t('services.academic')
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-primary rounded-xl">
                <img 
                  src="/Logo.jpg" 
                  alt="FUTURE ACADEMY Logo" 
                  className="w-7 h-7 object-contain"
                />
              </div>
              <span className="text-2xl font-bold">FUTURE ACADEMY</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-warm-orange" />
                <span>info@rebonnyc.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-warm-orange" />
                <span>+82 2-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-warm-orange" />
                <span>Seoul, South Korea</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/80 hover:text-warm-orange transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.services')}</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-white/80 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.stayUpdated')}</h3>
            <p className="text-white/80 text-sm mb-6">
              {t('footer.stayUpdatedDesc')}
            </p>
            <Button 
              onClick={() => scrollToSection('#contact')}
              className="bg-warm-orange hover:bg-warm-orange/90 text-white w-full transition-all duration-300"
            >
              {t('footer.contactUs')}
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
            <div className="mb-4 md:mb-0">
              {t('footer.copyright')}
            </div>
            <div className="flex gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Cookie Policy</span>
            </div>
          </div>
          
          {/* Made with love by Aryan Rajput */}
          <div className="flex justify-center items-center mt-4 pt-4 border-t border-white/5">
            <span className="text-sm text-white/50 flex items-center gap-2">
              Made with 
              <Heart size={14} className="text-red-400 fill-current" />
              by 
              <button 
                onClick={() => navigate('/aryanrajput')}
                className="text-warm-orange hover:text-warm-orange/80 transition-colors duration-200 font-medium"
              >
                Aryan Rajput
              </button>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;