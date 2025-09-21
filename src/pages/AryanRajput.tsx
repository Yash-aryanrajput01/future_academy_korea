import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Code, 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  Award,
  Lightbulb,
  Users,
  Target,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import aryanImage from "@/assets/Aryan.jpg";

const AryanRajput = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const skills = [
    { name: "React.js", level: "Expert" },
    { name: "TypeScript", level: "Expert" },
    { name: "Next.js", level: "Advanced" },
    { name: "Node.js", level: "Advanced" },
    { name: "Python", level: "Advanced" },
    { name: "UI/UX Design", level: "Expert" },
    { name: "Project Management", level: "Expert" },
    { name: "Team Leadership", level: "Expert" }
  ];

  const achievements = [
    {
      icon: Award,
      title: "Project Leadership",
      description: "Led the development of FUTURE ACADEMY website from concept to completion"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Implemented bilingual support and modern UI/UX design patterns"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Coordinated with stakeholders to deliver exceptional educational platform"
    },
    {
      icon: Target,
      title: "Quality Delivery",
      description: "Ensured high-quality, responsive, and accessible web application"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-secondary">
      {/* Header */}
      <div className="container mx-auto px-6 pt-24 pb-12">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Button>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden border-4 border-gradient-primary shadow-lg">
            <img 
              src={aryanImage} 
              alt="Aryan Rajput" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Aryan Rajput
          </h1>
          <p className="text-2xl text-education-blue font-semibold mb-6">
            Project Leader & Developer
          </p>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A passionate engineer from IIT Madras, India. The visionary developer behind FUTURE ACADEMY, 
            bringing innovative solutions to bridge Korean excellence with Indian education opportunities.
          </p>
        </div>

        {/* About Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <Card className="p-8 bg-white border-0 shadow-large animate-slide-up">
            <h2 className="text-3xl font-bold text-foreground mb-6">About the Developer</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Aryan Rajput is a passionate engineer from IIT Madras, India, currently working on 
              Ed Tech Company in Bengaluru. As a full-stack developer and project leader with extensive 
              experience in modern web technologies, Aryan led the development of the FUTURE ACADEMY platform.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Specializing in React.js, TypeScript, and modern UI/UX design, Aryan ensures that 
              every project meets the highest standards of quality, performance, and user experience. 
              The bilingual implementation and responsive design of FUTURE ACADEMY showcase 
              his technical expertise and attention to detail.
            </p>
            <div className="flex gap-4">
              <Button 
                className="bg-gradient-primary hover:opacity-90 text-white"
                onClick={() => window.open('https://github.com/Yash-aryanrajput01', '_blank')}
              >
                <Github size={16} className="mr-2" />
                GitHub
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open('https://www.linkedin.com/in/aryanrajputiitm/', '_blank')}
              >
                <Linkedin size={16} className="mr-2" />
                LinkedIn
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open('mailto:aryanrajput48034@gmail.com', '_blank')}
              >
                <Mail size={16} className="mr-2" />
                Email
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open('https://wa.me/917007602383', '_blank')}
              >
                <Phone size={16} className="mr-2" />
                WhatsApp
              </Button>
            </div>
          </Card>

          <Card className="p-8 bg-white border-0 shadow-large animate-slide-up">
            <h2 className="text-3xl font-bold text-foreground mb-6">Technical Skills</h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="bg-gradient-secondary p-4 rounded-xl">
                  <div className="font-semibold text-foreground mb-1">{skill.name}</div>
                  <div className="text-sm text-education-blue">{skill.level}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Project Achievements
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 text-center hover:shadow-large transition-all duration-300 hover:-translate-y-2 animate-fade-in border-0 bg-white"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{achievement.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Project Details */}
        <Card className="p-8 md:p-12 bg-white border-0 shadow-large animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              FUTURE ACADEMY Development
            </h2>
            <p className="text-xl text-muted-foreground">
              A comprehensive educational platform connecting Korean students with Indian opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-education-blue mb-2">100%</div>
              <div className="text-sm text-foreground">Bilingual Support</div>
              <div className="text-xs text-muted-foreground mt-1">English & Korean</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-success-green mb-2">5+</div>
              <div className="text-sm text-foreground">Major Sections</div>
              <div className="text-xs text-muted-foreground mt-1">Complete Platform</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-warm-orange mb-2">∞</div>
              <div className="text-sm text-foreground">Scalability</div>
              <div className="text-xs text-muted-foreground mt-1">Future Ready</div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              This project represents a perfect blend of technical excellence and user-centered design, 
              creating a seamless experience for Korean families seeking educational opportunities in India.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AryanRajput;
