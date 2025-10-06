import { Card } from "@/components/ui/card";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Gallery = () => {
  // Football gallery images - all football related content
  const galleryItems = [
    { 
      id: 1, 
      title: "Training Session", 
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 2, 
      title: "Team Practice", 
      imageUrl: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 3, 
      title: "Tournament Day", 
      imageUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 4, 
      title: "Skill Drills", 
      imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 5, 
      title: "Match Preparation", 
      imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 6, 
      title: "Victory Celebration", 
      imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 7, 
      title: "Youth Training", 
      imageUrl: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 8, 
      title: "Goalkeeper Training", 
      imageUrl: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    },
    { 
      id: 9, 
      title: "Team Huddle", 
      imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&h=500&fit=crop&crop=center",
      instagramUrl: "https://www.instagram.com/prokickarena/?hl=en"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Gallery & <span className="text-primary">Highlights</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Glimpses of our training sessions, tournaments, and memorable moments
            </p>
          </div>

          {/* Instagram CTA */}
          <div className="mb-12">
            <Card className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Instagram className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-1">Follow Us on Instagram</h3>
                    <p className="text-muted-foreground">@prokickarena - Stay updated with our latest posts</p>
                  </div>
                </div>
                <Button
                  asChild
                  className="gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <a
                    href="https://www.instagram.com/prokickarena/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Instagram
                    <ExternalLink className="ml-2" size={16} />
                  </a>
                </Button>
              </div>
            </Card>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {galleryItems.map((item) => (
              <Card
                key={item.id}
                className="aspect-square overflow-hidden group cursor-pointer hover:shadow-card transition-all duration-300 border-border hover:border-primary/30"
                onClick={() => window.open(item.instagramUrl, '_blank')}
              >
                <div className="w-full h-full relative">
                  {/* Instagram Image */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback to gradient if image fails to load
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  
                  {/* Fallback gradient background */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center absolute inset-0" style={{display: 'none'}}>
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Instagram className="text-primary" size={28} />
                      </div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                    </div>
                  </div>
                  
                  {/* Overlay with Instagram icon and title */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
                    <div className="w-12 h-12 mb-2 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Instagram className="text-white" size={20} />
                    </div>
                    <p className="font-semibold text-white text-center">{item.title}</p>
                    <p className="text-white/80 text-sm mt-1">Click to view on Instagram</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Check out our Instagram for live updates, match highlights, and training videos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
