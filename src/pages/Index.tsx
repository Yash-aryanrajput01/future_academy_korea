import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyBengaluru from "@/components/WhyBengaluru";
import IBCurriculum from "@/components/IBCurriculum";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <div id="about">
        <About />
      </div>
      <IBCurriculum />
      <div id="services">
        <Services />
      </div>
      <div id="bengaluru">
        <WhyBengaluru />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
