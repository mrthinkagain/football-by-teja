import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Users, Trophy, Clock } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      title: "Kids Program",
      age: "Ages 6-14",
      icon: Users,
      features: [
        "Age-appropriate skill development",
        "Focus on fundamentals and technique",
        "Fun, engaging training methods",
        "Character building through sports",
        "Tournament participation opportunities",
        "Safety-first approach"
      ],
      color: "from-primary to-secondary"
    },
    {
      title: "Adults Program",
      age: "Ages 15+",
      icon: Trophy,
      features: [
        "Advanced tactical training",
        "Competitive match preparation",
        "Fitness and conditioning focus",
        "Team strategy development",
        "League and tournament exposure",
        "Skill refinement sessions"
      ],
      color: "from-secondary to-primary"
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="programs" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our <span className="text-primary">Programs</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored training programs designed for different age groups and skill levels
            </p>
          </div>

          {/* Training Time Banner */}
          <div className="mb-12">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
                <Clock className="text-primary" size={40} />
                <div>
                  <h3 className="font-bold text-xl text-foreground mb-1">Training Schedule</h3>
                  <p className="text-muted-foreground">
                    Every day: <span className="font-semibold text-primary">5:30 AM – 7:00 AM</span>
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Program Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-primary transition-all duration-300 border-border hover:border-primary/50"
              >
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{program.title}</h3>
                      <p className="text-muted-foreground font-medium">{program.age}</p>
                    </div>
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${program.color} flex items-center justify-center`}>
                      <program.icon className="text-white" size={28} />
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check className="text-primary flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    onClick={scrollToContact}
                    className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Enroll Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Not sure which program is right for you?
            </p>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToContact}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
