import { Card } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Patel",
      role: "Parent of 10-year-old",
      text: "My son's confidence and skills have improved dramatically since joining Pro Kick Arena. The coaches are professional and truly care about each child's development.",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      role: "Parent of 8-year-old",
      text: "The early morning training instills discipline and the coaching quality is top-notch. We're so glad we found this academy!",
      rating: 5
    },
    {
      name: "Arjun Kumar",
      role: "Adult Player",
      text: "As someone who started playing later in life, the adult program has been perfect. Great team environment and professional coaching.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Parent of 12-year-old",
      text: "The tournament exposure and competitive training have really helped my daughter grow as a player. Highly recommend Pro Kick Arena!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              What Our <span className="text-primary">Community Says</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from parents and players who are part of the Pro Kick Arena family
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-card transition-all duration-300 border-border hover:border-primary/30 relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote size={60} className="text-primary" />
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Stars */}
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-primary fill-primary" size={20} />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author Info */}
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 max-w-2xl mx-auto">
              <p className="text-muted-foreground mb-2">
                Join <span className="text-primary font-semibold">100+ families</span> who trust Pro Kick Arena
              </p>
              <p className="text-sm text-muted-foreground">
                Be part of our growing football community in Hyderabad
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
