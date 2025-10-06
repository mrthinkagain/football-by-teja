import { Card } from "@/components/ui/card";
import { MapPin, User, Phone } from "lucide-react";

const Branches = () => {
  const branches = [
    {
      id: 1,
      name: "Pro Kick Kowkur",
      type: "Head Branch",
      manager: "Rajnish Shanker",
      location: "Kowkur, Hyderabad",
      description: "Our main branch offering comprehensive football training programs"
    },
    {
      id: 2,
      name: "Proten Yapral",
      type: "Branch",
      manager: "Branch Manager",
      location: "Yapral, Hyderabad",
      description: "Professional training facility with modern amenities"
    },
    {
      id: 3,
      name: "Full Toss Bolram",
      type: "Branch",
      manager: "Branch Manager",
      location: "Bolram, Hyderabad",
      description: "Community-focused training center for local players"
    }
  ];

  return (
    <section id="branches" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our <span className="text-primary">Branches</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Multiple locations across Hyderabad to serve you better
            </p>
          </div>

          {/* Branches Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <Card
                key={branch.id}
                className={`p-6 border-border hover:shadow-card transition-all duration-300 hover:border-primary/30 ${
                  index === 0 ? 'lg:col-span-1 md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Branch Type Badge */}
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      branch.type === 'Head Branch' 
                        ? 'bg-primary/20 text-primary border border-primary/30' 
                        : 'bg-secondary/20 text-secondary border border-secondary/30'
                    }`}>
                      {branch.type}
                    </span>
                  </div>

                  {/* Branch Name */}
                  <h3 className="text-xl font-bold text-foreground">
                    {branch.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin size={16} />
                    <span className="text-sm">{branch.location}</span>
                  </div>

                  {/* Manager */}
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <User size={16} />
                    <span className="text-sm">Managed by {branch.manager}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {branch.description}
                  </p>

                  {/* Contact Button */}
                  <div className="pt-4">
                    <button className="w-full bg-primary/10 hover:bg-primary/20 text-primary font-semibold py-2 px-4 rounded-lg transition-colors duration-200">
                      Contact Branch
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Visit any of our branches to start your football journey today!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Branches;
