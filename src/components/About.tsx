import { Shield, Award, Target, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "AIFF Registered",
      description: "Officially recognized by the All India Football Federation"
    },
    {
      icon: Award,
      title: "Certified Coaches",
      description: "Experienced and qualified coaching staff"
    },
    {
      icon: Target,
      title: "Structured Training",
      description: "Age-appropriate programs focused on skill development"
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building character through teamwork and sportsmanship"
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              About <span className="text-primary">Pro Kick Arena</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Where passion meets performance. We're committed to nurturing football talent from the grassroots level.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">
                Kickstart Your Football Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Pro Kick Arena Football Club is an AIFF registered academy dedicated to providing world-class football training to kids and adults in Hyderabad. In partnership with Proten Sports, we offer a professional training environment at our state-of-the-art turf facility.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to develop not just skilled players, but confident individuals who understand the values of discipline, teamwork, and perseverance. With early morning training sessions and experienced coaches, we're building the future of Indian football.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center">
                    <Shield className="text-primary" size={20} />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">AIFF</span>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Official Partner</p>
                  <p className="text-sm text-muted-foreground">Proten Sports</p>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="p-6 hover:shadow-card transition-shadow duration-300 border-border hover:border-primary/30"
                >
                  <feature.icon className="text-primary mb-4" size={32} />
                  <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Location Info */}
          <Card className="p-8 bg-card border-border">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-lg text-foreground">Training Location</h4>
                <p className="text-muted-foreground">
                  Proten Sports Turf Ground, Plot No. 222, 223<br />
                  Meher Baba Colony Phase 2, Yapral<br />
                  Hyderabad, Secunderabad, Telangana 500087
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-lg text-foreground">Contact Us</h4>
                <p className="text-muted-foreground">
                  📞 8801448454<br />
                  📞 9491226415<br />
                  📸 @prokickarena
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
