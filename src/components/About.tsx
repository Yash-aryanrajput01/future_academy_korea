import { Card } from "@/components/ui/card";
import { Heart, Users, Target, Lightbulb } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const values = [
    {
      icon: Heart,
      title: t('about.culturalBridge'),
      description: t('about.culturalBridgeDesc')
    },
    {
      icon: Users,
      title: t('about.personalGuidance'),
      description: t('about.personalGuidanceDesc')
    },
    {
      icon: Target,
      title: t('about.focusedExpertise'),
      description: t('about.focusedExpertiseDesc')
    },
    {
      icon: Lightbulb,
      title: t('about.futureVision'),
      description: t('about.futureVisionDesc')
    }
  ];

  return (
    <section className="py-24 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('about.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-3xl p-8 md:p-12 mb-16 shadow-medium animate-slide-up">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">{t('about.mission')}</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('about.missionText1')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.missionText2')}
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-education-blue-light p-6 rounded-2xl">
                <h4 className="font-semibold text-education-blue mb-2">{t('about.whyBengaluru')}</h4>
                <p className="text-sm text-foreground">{t('about.whyBengaluruText')}</p>
              </div>
              <div className="bg-international-teal-light p-6 rounded-2xl">
                <h4 className="font-semibold text-international-teal mb-2">{t('about.whyIndus')}</h4>
                <p className="text-sm text-foreground">{t('about.whyIndusText')}</p>
              </div>
              <div className="bg-success-green-light p-6 rounded-2xl">
                <h4 className="font-semibold text-success-green mb-2">{t('about.whyKorean')}</h4>
                <p className="text-sm text-foreground">{t('about.whyKoreanText')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <Card 
                key={index} 
                className="p-8 text-center hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-fade-in border-0 bg-white"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;