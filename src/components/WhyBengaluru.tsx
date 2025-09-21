import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Building2, 
  Cpu, 
  Globe, 
  TrendingUp, 
  Users2, 
  Zap,
  MapPin,
  Star
} from "lucide-react";
import bengaluruSkyline from "@/assets/bengaluru-skyline.jpg";

const WhyBengaluru = () => {
  const { t } = useLanguage();
  const advantages = [
    {
      icon: Cpu,
      title: t('bengaluru.siliconValley'),
      description: t('bengaluru.siliconValleyDesc'),
      stat: "4000+ Tech Companies"
    },
    {
      icon: Globe,
      title: t('bengaluru.international'),
      description: t('bengaluru.internationalDesc'),
      stat: "50+ Countries Represented"
    },
    {
      icon: TrendingUp,
      title: t('bengaluru.innovation'),
      description: t('bengaluru.innovationDesc'),
      stat: "#1 Innovation City"
    },
    {
      icon: Users2,
      title: t('bengaluru.education'),
      description: t('bengaluru.educationDesc'),
      stat: "Top 5% Schools Globally"
    }
  ];

  const schoolHighlights = [
    "International Baccalaureate (IB) curriculum",
    "State-of-the-art campus facilities",
    "Diverse international student body",
    "Excellent university placement record",
    "Strong emphasis on technology and innovation",
    "Comprehensive extracurricular programs"
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('bengaluru.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('bengaluru.subtitle')}
          </p>
        </div>

        {/* Bengaluru Overview */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-education-blue" size={28} />
              <h3 className="text-3xl font-bold text-foreground">{t('bengaluru.itCapital')}</h3>
            </div>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {t('bengaluru.description')}
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-education-blue-light p-6 rounded-xl">
                <div className="text-2xl font-bold text-education-blue mb-2">60%</div>
                <div className="text-sm text-foreground">{t('bengaluru.itExports')}</div>
              </div>
              <div className="bg-international-teal-light p-6 rounded-xl">
                <div className="text-2xl font-bold text-international-teal mb-2">12M+</div>
                <div className="text-sm text-foreground">{t('bengaluru.cityPopulation')}</div>
              </div>
              <div className="bg-success-green-light p-6 rounded-xl">
                <div className="text-2xl font-bold text-success-green mb-2">3rd</div>
                <div className="text-sm text-foreground">{t('bengaluru.techCluster')}</div>
              </div>
              <div className="bg-warm-orange-light p-6 rounded-xl">
                <div className="text-2xl font-bold text-warm-orange mb-2">400+</div>
                <div className="text-sm text-foreground">{t('bengaluru.multinationalCompanies')}</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <img 
              src={bengaluruSkyline} 
              alt="Modern Bengaluru skyline showcasing IT infrastructure"
              className="w-full h-96 object-cover rounded-3xl shadow-large"
            />
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-3xl" />
          </div>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {advantages.map((advantage, index) => {
            const IconComponent = advantage.icon;
            return (
              <Card 
                key={index}
                className="p-8 text-center hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-slide-up border-0 bg-white"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent size={28} className="text-white" />
                </div>
                <div className="text-2xl font-bold text-warm-orange mb-2">{advantage.stat}</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{advantage.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Indus International School Spotlight */}
        <div className="bg-gradient-secondary rounded-3xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Star className="text-warm-orange" size={28} />
                <h3 className="text-3xl font-bold text-foreground">{t('bengaluru.indusTitle')}</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t('bengaluru.indusDesc')}
              </p>

              <div className="grid grid-cols-1 gap-4">
                {schoolHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-medium">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-education-blue mb-2">96%</div>
                <div className="text-sm text-muted-foreground">{t('bengaluru.universityAcceptance')}</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('bengaluru.globalUniversities')}</span>
                  <span className="text-sm font-semibold text-success-green">{t('bengaluru.excellent')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('bengaluru.koreanStudentSupport')}</span>
                  <span className="text-sm font-semibold text-success-green">{t('bengaluru.dedicated')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('bengaluru.technologyIntegration')}</span>
                  <span className="text-sm font-semibold text-success-green">{t('bengaluru.advanced')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{t('bengaluru.culturalDiversity')}</span>
                  <span className="text-sm font-semibold text-success-green">{t('bengaluru.outstanding')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyBengaluru;