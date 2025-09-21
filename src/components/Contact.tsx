import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Calendar,
  ArrowRight
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "admission"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "", service: "admission" });
  };

  const contactInfo = [
    // Contact via email
    // {
    //   icon: Mail,
    //   title: "Email Us",
    //   details: "info@rebonnyc.com",
    //   description: "Get detailed information about our services"
    // },
    {
      icon: Phone,
      title: "Call Us",
      details: "+82 1068040588",
      description: "Speak directly with our education consultants"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Seoul, South Korea",
      description: "Schedule an in-person consultation"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "Mon-Fri 9AM-6PM KST",
      description: "We're here to help during business hours"
    }
  ];

  const nextSteps = [
    {
      icon: MessageSquare,
      title: "Initial Consultation",
      description: "Share your educational goals and timeline"
    },
    {
      icon: Calendar,
      title: "School Assessment",
      description: "We evaluate the best fit for your child"
    },
    {
      icon: ArrowRight,
      title: "Application Process",
      description: "Complete guidance through admission requirements"
    }
  ];

  return (
    <section className="py-24 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Form */}
          {/* <Card className="p-8 md:p-10 bg-white border-0 shadow-large animate-slide-up">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-3">{t('contact.sendMessage')}</h3>
              <p className="text-muted-foreground">{t('contact.formDesc')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('contact.name')} *</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('contact.email')} *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{t('contact.phone')}</Label>
                <Input
                  id="phone"
                  placeholder="+82 1068040588"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">{t('contact.service')}</Label>
                <select
                  id="service"
                  className="w-full p-3 border border-input rounded-lg bg-background"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  <option value="admission">School Admission Consulting</option>
                  <option value="relocation">Relocation Services</option>
                  <option value="cultural">Cultural Integration Support</option>
                  <option value="academic">Academic Support</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t('contact.message')} *</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your educational goals and how we can help..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-gradient-primary hover:opacity-90 text-white text-lg py-4 transition-all duration-300 hover:scale-105"
              >
                {t('contact.send')}
                <Send className="ml-2" size={20} />
              </Button>
            </form>
          </Card> */}

          {/* Contact Information & Next Steps */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="animate-slide-up">
              <h3 className="text-2xl font-bold text-foreground mb-6">{t('contact.getInTouch')}</h3>
              <div className="grid gap-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-gradient-primary w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        <p className="text-lg font-medium text-education-blue mb-1">{info.details}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next Steps */}
            <Card className="p-8 bg-white border-0 shadow-medium animate-fade-in">
              <h3 className="text-xl font-bold text-foreground mb-6">{t('contact.nextSteps')}</h3>
              <div className="space-y-6">
                {nextSteps.map((step, index) => {
                  const IconComponent = step.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-education-blue-light w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent size={18} className="text-education-blue" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;