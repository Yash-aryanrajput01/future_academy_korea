import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  BookOpen,
  Users,
  Award,
  Globe,
  GraduationCap,
  Target,
  Lightbulb,
  Star
} from "lucide-react";

const IBCurriculum = () => {
  const { t } = useLanguage();

  const ibPrograms = [
    {
      icon: BookOpen,
      title: t('ib.pypTitle'),
      age: t('ib.pypAge'),
      description: t('ib.pypDesc')
    },
    {
      icon: Users,
      title: t('ib.mypTitle'),
      age: t('ib.mypAge'),
      description: t('ib.mypDesc')
    },
    {
      icon: Award,
      title: t('ib.dpTitle'),
      age: t('ib.dpAge'),
      description: t('ib.dpDesc')
    },
    {
      icon: GraduationCap,
      title: t('ib.cpTitle'),
      age: t('ib.cpAge'),
      description: t('ib.cpDesc')
    }
  ];

  const keyFeatures = [
    {
      icon: Target,
      title: t('ib.holisticTitle'),
      description: t('ib.holisticDesc')
    },
    {
      icon: Lightbulb,
      title: t('ib.lifelongTitle'),
      description: t('ib.lifelongDesc')
    },
    {
      icon: Globe,
      title: t('ib.globalTitle'),
      description: t('ib.globalDesc')
    },
    {
      icon: Star,
      title: t('ib.excellenceTitle'),
      description: t('ib.excellenceDesc')
    }
  ];

  return (
    <section className="py-24 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="text-education-blue" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              {t('ib.title')}
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            {t('ib.subtitle')}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Main Description */}
          <div className="animate-slide-up">
            <Card className="p-8 bg-white border-0 shadow-large">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {t('ib.empoweringTitle')}
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('ib.empoweringDesc1')}
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('ib.empoweringDesc2')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('ib.empoweringDesc3')}
              </p>
            </Card>
          </div>

          {/* Right Column - Key Features */}
          <div className="animate-slide-up">
            <Card className="p-8 bg-white border-0 shadow-large">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {t('ib.specialTitle')}
              </h3>
              <div className="space-y-6">
                {keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-2 bg-gradient-primary rounded-lg">
                      <feature.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* IB Programs Section */}
        <div className="animate-fade-in">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              {t('ib.programsTitle')}
            </h3>
            <p className="text-lg text-muted-foreground">
              {t('ib.programsSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ibPrograms.map((program, index) => (
              <Card 
                key={index} 
                className="p-6 text-center border-0 bg-white shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <program.icon size={28} className="text-white" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">{program.title}</h4>
                <p className="text-education-blue font-medium mb-3">{program.age}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{program.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <Card className="p-8 bg-gradient-primary text-white border-0 shadow-large max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              {t('ib.ctaTitle')}
            </h3>
            <p className="text-white/90 mb-6">
              {t('ib.ctaDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-education-blue px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                {t('ib.ctaLearnMore')}
              </button>
              <button className="border border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                {t('ib.ctaSchedule')}
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default IBCurriculum;
