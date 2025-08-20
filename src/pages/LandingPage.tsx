import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Stethoscope, 
  Calendar, 
  Shield, 
  Users, 
  Clock, 
  Star,
  CheckCircle,
  ArrowRight,
  Activity,
  Brain,
  Zap,
  Globe,
  Award,
  TrendingUp
} from "lucide-react";
import heroImage from "@/assets/medical-hero.jpg";

const LandingPage = () => {
  const stats = [
    { number: "50K+", label: "Happy Patients", icon: Users },
    { number: "1,200+", label: "Expert Doctors", icon: Stethoscope },
    { number: "98%", label: "Satisfaction Rate", icon: Star },
    { number: "24/7", label: "Support Available", icon: Clock }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Diagnostics",
      description: "Advanced AI algorithms assist in accurate diagnosis and personalized treatment recommendations.",
      color: "text-purple-500"
    },
    {
      icon: Shield,
      title: "HIPAA Compliant Security",
      description: "Bank-level encryption ensures your medical data stays private and secure at all times.",
      color: "text-green-500"
    },
    {
      icon: Zap,
      title: "Instant Consultations",
      description: "Connect with specialists within minutes through our real-time video consultation platform.",
      color: "text-yellow-500"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Access healthcare professionals from around the world, breaking geographical barriers.",
      color: "text-blue-500"
    },
    {
      icon: Activity,
      title: "Health Monitoring",
      description: "Continuous health tracking with wearable device integration and smart alerts.",
      color: "text-red-500"
    },
    {
      icon: Award,
      title: "Certified Excellence",
      description: "All our doctors are board-certified with verified credentials and stellar reviews.",
      color: "text-indigo-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      content: "MedPulse transformed how I manage my healthcare. The AI recommendations are incredibly accurate!",
      rating: 5
    },
    {
      name: "Dr. Michael Chen",
      role: "Cardiologist",
      content: "The platform's efficiency allows me to focus more on patient care rather than administrative tasks.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Patient",
      content: "Booking appointments has never been easier. The interface is intuitive and the doctors are excellent.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Heart className="h-8 w-8 text-primary animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-ping"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MedPulse
              </span>
              <Badge variant="secondary" className="ml-2 animate-fade-in">
                v2.0
              </Badge>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">Reviews</a>
              <a href="#stats" className="text-muted-foreground hover:text-primary transition-colors">About</a>
            </div>
            <div className="flex items-center space-x-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link to="/login">
                <Button size="sm" className="group">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <Badge className="animate-bounce">
                  <Zap className="w-3 h-3 mr-1" />
                  Now with AI Assistant
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  The Future of
                  <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
                    Healthcare
                  </span>
                  <span className="block text-foreground">is Here</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Experience seamless healthcare management with AI-powered diagnostics, 
                  instant consultations, and personalized care - all in one revolutionary platform.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login" className="group">
                  <Button size="lg" className="w-full sm:w-auto group-hover:shadow-lg transition-all duration-300">
                    <Users className="mr-2 h-5 w-5" />
                    Start as Patient
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/login" className="group">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto group-hover:bg-primary/5 transition-all duration-300">
                    <Stethoscope className="mr-2 h-5 w-5" />
                    Join as Doctor
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">4.9/5</span> from 12,000+ reviews
                </p>
              </div>
            </div>

            <div className="relative animate-slide-up">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl animate-pulse"></div>
              <img 
                src={heroImage} 
                alt="Advanced medical technology and healthcare professionals" 
                className="relative rounded-3xl shadow-2xl w-full h-auto border border-white/20"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border animate-bounce">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="text-sm font-medium">AI Health Check Complete</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="medical-card p-6 hover:scale-105 transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:animate-pulse" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="animate-bounce">Revolutionary Features</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Why Healthcare Leaders Choose
              <span className="block text-primary">MedPulse</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience next-generation healthcare technology that puts patients and providers first, 
              powered by cutting-edge AI and seamless user experience.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="medical-card p-8 group hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl bg-muted group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight className="ml-1 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="animate-bounce mb-4">Trusted by Thousands</Badge>
            <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real stories from patients and doctors who've experienced the MedPulse difference
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="medical-card p-8 hover:scale-105 transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <Badge className="bg-white/20 text-white border-white/30">
              <TrendingUp className="w-3 h-3 mr-1" />
              Join the Revolution
            </Badge>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Transform Your Healthcare
              <span className="block">Experience Today</span>
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Join over 50,000 patients and 1,200+ doctors who trust MedPulse for their healthcare needs. 
              Experience the future of medicine, today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/login">
                <Button size="lg" variant="secondary" className="group animate-pulse-medical">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <div className="text-sm text-white/80">
                No credit card required • Free forever plan
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-primary animate-pulse" />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  MedPulse
                </span>
              </div>
              <p className="text-muted-foreground max-w-md leading-relaxed">
                Revolutionizing healthcare through AI-powered technology, connecting patients with 
                world-class medical professionals for better health outcomes.
              </p>
              <div className="flex space-x-4">
                <Badge variant="outline">ISO 27001 Certified</Badge>
                <Badge variant="outline">HIPAA Compliant</Badge>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">About Us</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">How it Works</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Security</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Careers</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Support</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Help Center</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Contact</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 MedPulse. Connecting healthcare, one pulse at a time.
            </p>
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                All systems operational
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;