import { Card } from "@/components/ui/card";
import { Award, Star } from "lucide-react";
import rajnishPhoto from "@/assets/rajnish.png.png";

const Coaches = () => {
  const coaches = [
    {
      name: "Rajnish Shanker",
      certification: "Head Coach & Manager",
      experience: "15+ years coaching experience",
      specialty: "Head Branch - Pro Kick Kowkur",
      bio: "Experienced head coach managing the main branch at Pro Kick Kowkur. Specialized in developing young talent and building championship-winning teams.",
      image: rajnishPhoto,
      isHeadCoach: true,
      achievements: ["AIFF Certified", "Championship Winner", "Youth Development Expert"]
    },
    {
      name: "Assistant Coach Team",
      certification: "AIFF Certified",
      experience: "5+ years coaching experience",
      specialty: "Branch Coaches",
      bio: "Our dedicated assistant coaches work across all branches to ensure consistent training quality and player development."
    },
    {
      name: "Specialized Trainers",
      certification: "Fitness & Technical Experts",
      experience: "8+ years experience",
      specialty: "Skill Development & Conditioning",
      bio: "Expert trainers focusing on technical skills, physical conditioning, and mental preparation for competitive football."
    }
  ];

  return (
    <section id="coaches" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Meet Our <span className="text-primary">Expert Coaches</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn from certified professionals dedicated to your football journey
            </p>
          </div>

          {/* Coaches Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {coaches.map((coach, index) => (
              <Card
                key={index}
                className={`p-6 hover:shadow-card transition-all duration-300 border-border hover:border-primary/30 group ${
                  coach.isHeadCoach 
                    ? 'ring-2 ring-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-lg' 
                    : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Coach Photo */}
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 group-hover:scale-105 transition-transform">
                    {coach.image ? (
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to gradient if image fails to load
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className={`w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center ${coach.image ? 'hidden' : 'flex'}`}>
                      <Star className="text-white" size={40} />
                    </div>
                  </div>

                  {/* Coach Info */}
                  <div className="text-center space-y-2">
                    <h3 className={`text-xl font-bold ${coach.isHeadCoach ? 'text-primary' : 'text-foreground'}`}>
                      {coach.name}
                      {coach.isHeadCoach && <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">HEAD COACH</span>}
                    </h3>
                    <div className="flex items-center justify-center space-x-2 text-primary">
                      <Award size={16} />
                      <span className="text-sm font-medium">{coach.certification}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{coach.experience}</p>
                    
                    {/* Achievements for Head Coach */}
                    {coach.achievements && (
                      <div className="flex flex-wrap justify-center gap-1 mt-2">
                        {coach.achievements.map((achievement, idx) => (
                          <span key={idx} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                            {achievement}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Specialty Badge */}
                  <div className="bg-primary/10 rounded-lg p-3 text-center">
                    <p className="text-sm font-semibold text-primary">{coach.specialty}</p>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground text-center leading-relaxed">
                    {coach.bio}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-12 text-center">
            <Card className="p-6 bg-card border-primary/20 max-w-2xl mx-auto">
              <p className="text-muted-foreground">
                All our coaches are <span className="text-primary font-semibold">certified by AIFF/AFC</span> and have
                extensive experience in both playing and coaching football at competitive levels.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coaches;
