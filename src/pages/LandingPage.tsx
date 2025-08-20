import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Stethoscope, Calendar, Shield, Users, Clock } from "lucide-react";
import heroImage from "@/assets/medical-hero.jpg";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">MedPulse</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link to="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white animate-fade-in">
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Healthcare Made
                <span className="block text-secondary-light">Simple & Secure</span>
              </h1>
              <p className="text-xl mb-8 text-white/90 leading-relaxed">
                Connect with certified doctors, manage appointments, and access your medical records 
                all in one secure platform. Experience the future of healthcare today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    <Users className="mr-2 h-5 w-5" />
                    I'm a Patient
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                    <Stethoscope className="mr-2 h-5 w-5" />
                    I'm a Doctor
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-slide-up">
              <img 
                src={heroImage} 
                alt="Healthcare professionals in modern medical facility" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose MedPulse?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our platform bridges the gap between patients and healthcare providers with cutting-edge technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: "Easy Scheduling",
                description: "Book appointments with your preferred doctors in just a few clicks. View availability in real-time."
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your medical data is encrypted and protected with industry-leading security standards."
              },
              {
                icon: Clock,
                title: "24/7 Access",
                description: "Access your medical records, prescriptions, and appointment history anytime, anywhere."
              },
              {
                icon: Heart,
                title: "AI-Assisted Care",
                description: "Get personalized health insights and prescription recommendations powered by AI."
              },
              {
                icon: Users,
                title: "Expert Doctors",
                description: "Connect with board-certified specialists across all medical fields and subspecialties."
              },
              {
                icon: Stethoscope,
                title: "Comprehensive Care",
                description: "From consultations to follow-ups, manage your entire healthcare journey in one place."
              }
            ].map((feature, index) => (
              <Card key={index} className="medical-card p-8 text-center hover:scale-105 transition-transform duration-300">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Healthcare Experience?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of patients and doctors who trust MedPulse for their healthcare needs
          </p>
          <Link to="/login">
            <Button size="lg" variant="secondary" className="animate-pulse-medical">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">MedPulse</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 MedPulse. Connecting healthcare, one pulse at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;