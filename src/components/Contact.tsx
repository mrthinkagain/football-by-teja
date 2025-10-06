import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const whatsappLink = "https://wa.me/918801448454?text=Hey%2C%20can%20I%20know%20more%20about%20coaching%20and%20fees%3F";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend mockup - show success message
    toast.success("Thank you! We'll get back to you soon.");
    setFormData({ name: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to start your football journey? Reach out to us today!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8 border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="border-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your interest..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="border-input resize-none"
                  />
                </div>

                <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-opacity">
                  Submit Inquiry
                </Button>
              </form>

              {/* WhatsApp Quick Contact */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-3">Prefer instant messaging?</p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2" size={20} />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Cards */}
              <Card className="p-6 border-border hover:shadow-card transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Call Us</h4>
                    <p className="text-muted-foreground">8801448454</p>
                    <p className="text-muted-foreground">9491226415</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border hover:shadow-card transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Visit Us</h4>
                    <p className="text-muted-foreground">
                      Proten Sports Turf Ground<br />
                      Plot No. 222, 223 Meher Baba Colony Phase 2<br />
                      Yapral, Hyderabad, Telangana 500087
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border hover:shadow-card transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Instagram className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Follow Us</h4>
                    <a
                      href="https://www.instagram.com/prokickarena/?hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      @prokickarena
                    </a>
                  </div>
                </div>
              </Card>

              {/* Embedded Map */}
              <Card className="overflow-hidden border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.7856479288344!2d78.55!3d17.49!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI5JzI0LjAiTiA3OMKwMzMnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pro Kick Arena Location"
                />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
