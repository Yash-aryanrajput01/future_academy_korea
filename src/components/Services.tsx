import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  GraduationCap, 
  FileText, 
  Users, 
  Plane, 
  Home, 
  BookOpen,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const { t } = useLanguage();
  const services = [
    {
      icon: FileText,
      title: t('services.admission'),
      description: t('services.admissionDesc'),
      features: ["Application assistance", "Document preparation", "Interview coaching", "Timeline management"]
    },
    {
      icon: Users,
      title: t('services.cultural'),
      description: t('services.culturalDesc'),
      features: ["Cultural orientation", "Language support", "Peer connection", "Family guidance"]
    },
    {
      icon: Plane,
      title: t('services.relocation'),
      description: t('services.relocationDesc'),
      features: ["Visa assistance", "Housing guidance", "City orientation", "Legal documentation"]
    },
    {
      icon: BookOpen,
      title: t('services.academic'),
      description: t('services.academicDesc'),
      features: ["Tutoring coordination", "Progress monitoring", "Parent communication", "Career counseling"]
    }
  ];

  const process = [
    {
      step: "01",
      title: t('services.step1'),
      description: t('services.step1Desc')
    },
    {
      step: "02", 
      title: t('services.step2'),
      description: t('services.step2Desc')
    },
    {
      step: "03",
      title: t('services.step3'),
      description: t('services.step3Desc')
    },
    {
      step: "04",
      title: t('services.step4'),
      description: t('services.step4Desc')
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="p-8 hover:shadow-large transition-all duration-300 hover:-translate-y-1 animate-slide-up border-0 bg-white"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-primary w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-foreground">
                          <CheckCircle size={16} className="text-success-green flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-secondary rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {t('services.processTitle')}
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('services.processSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-3">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-white text-lg px-8 py-4 transition-all duration-300 hover:scale-105"
            >
              {t('services.startApplication')}
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;