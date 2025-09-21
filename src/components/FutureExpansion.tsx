import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  MapPin, 
  School, 
  TrendingUp, 
  Users, 
  Star,
  ArrowRight,
  Building2,
  Globe
} from "lucide-react";

const FutureExpansion = () => {
  const { t } = useLanguage();
  const futureCities = [
    {
      city: t('expansion.mumbai'),
      description: t('expansion.mumbaiDesc'),
      highlight: t('expansion.mumbaiHighlight'),
      schools: "15+ Partner Schools"
    },
    {
      city: t('expansion.delhi'),
      description: t('expansion.delhiDesc'),
      highlight: t('expansion.delhiHighlight'),
      schools: "20+ Partner Schools"
    },
    {
      city: t('expansion.pune'),
      description: t('expansion.puneDesc'),
      highlight: t('expansion.puneHighlight'),
      schools: "12+ Partner Schools"
    },
    {
      city: t('expansion.chennai'),
      description: t('expansion.chennaiDesc'),
      highlight: t('expansion.chennaiHighlight'),
      schools: "10+ Partner Schools"
    }
  ];

  const expansionStats = [
    {
      icon: School,
      number: "50+",
      label: t('expansion.schoolsPipeline'),
      description: t('expansion.schoolsPipelineDesc')
    },
    {
      icon: MapPin,
      number: "8",
      label: t('expansion.targetCities'),
      description: t('expansion.targetCitiesDesc')
    },
    {
      icon: Users,
      number: "1000+",
      label: t('expansion.students2027'),
      description: t('expansion.students2027Desc')
    },
    {
      icon: TrendingUp,
      number: "300%",
      label: t('expansion.growthProjection'),
      description: t('expansion.growthProjectionDesc')
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Globe className="text-education-blue" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              {t('expansion.title')}
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('expansion.subtitle')}
          </p>
        </div>

        {/* Current Success */}
        <div className="bg-gradient-secondary rounded-3xl p-8 md:p-12 mb-16 animate-slide-up">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Star className="text-warm-orange" size={28} />
                <h3 className="text-3xl font-bold text-foreground">{t('expansion.proven')}</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t('expansion.provenDesc')}
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-soft">
                  <div className="text-2xl font-bold text-education-blue mb-2">100+</div>
                  <div className="text-sm text-foreground">Korean Students Placed</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-soft">
                  <div className="text-2xl font-bold text-success-green mb-2">98%</div>
                  <div className="text-sm text-foreground">Family Satisfaction Rate</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {expansionStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Card key={index} className="p-6 text-center border-0 bg-white shadow-medium">
                    <div className="bg-gradient-primary w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent size={20} className="text-white" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-2">{stat.number}</div>
                    <div className="text-sm font-semibold text-education-blue mb-2">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.description}</div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Future Cities */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {t('expansion.nextDestinations')}
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('expansion.nextDestinationsDesc')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {futureCities.map((city, index) => (
              <Card 
                key={index}
                className="p-8 hover:shadow-large transition-all duration-300 hover:-translate-y-2 animate-fade-in border-0 bg-white"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="text-center">
                  <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Building2 size={28} className="text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-foreground mb-3">{city.city}</h4>
                  <div className="text-sm font-semibold text-warm-orange mb-4">{city.highlight}</div>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{city.description}</p>
                  <div className="bg-education-blue-light p-3 rounded-lg">
                    <div className="text-sm font-semibold text-education-blue">{city.schools}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('expansion.timeline')}</h3>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              {t('expansion.timelineDesc')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">2024</span>
              </div>
              <h4 className="text-xl font-bold mb-3">{t('expansion.foundation')}</h4>
              <p className="text-white/80 text-sm">
                {t('expansion.foundationDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">2025</span>
              </div>
              <h4 className="text-xl font-bold mb-3">{t('expansion.growth')}</h4>
              <p className="text-white/80 text-sm">
                {t('expansion.growthDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">2026+</span>
              </div>
              <h4 className="text-xl font-bold mb-3">{t('expansion.national')}</h4>
              <p className="text-white/80 text-sm">
                {t('expansion.nationalDesc')}
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4 transition-all duration-300"
            >
              {t('expansion.joinJourney')}
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureExpansion;