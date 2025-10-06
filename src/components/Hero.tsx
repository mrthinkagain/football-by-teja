import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const whatsappLink = "https://wa.me/918801448454?text=Hey%2C%20can%20I%20know%20more%20about%20coaching%20and%20fees%3F";

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden w-full"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center w-full">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up w-full">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-6 py-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary-foreground font-medium">AIFF Registered Football Club</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-shadow">
            Grassroots Level Football Coaching for{" "}
            <span className="text-primary">Kids & Adults</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Certified Coaches • Competitive Training • Tournament Exposure
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="gradient-primary text-primary-foreground hover:opacity-90 transition-opacity text-lg px-8 py-6 shadow-primary group"
            >
              Join Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-white text-white hover:bg-white hover:text-foreground transition-all text-lg px-8 py-6"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2" size={20} />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Training Time Badge */}
          <div className="pt-12">
            <p className="text-white/80 text-sm uppercase tracking-wider mb-2">Training Timings</p>
            <p className="text-white text-2xl font-semibold">5:30 AM – 7:00 AM</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
