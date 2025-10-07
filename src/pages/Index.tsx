import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Heart, Users, Shield, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(var(--primary)/0.2),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,hsl(var(--secondary)/0.2),transparent_50%)]" />
        
        <nav className="relative glass-strong border-b border-primary/30">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary animate-glow" />
              <span className="text-xl font-bold neon-text">Travelfree</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" className="hover-glow">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-primary hover:bg-primary/90 neon-border hover-glow">Sign Up</Button>
              </Link>
            </div>
          </div>
        </nav>
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="neon-text">Travel Free</span>,
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Connect Deeply
              </span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">
              Experience authentic cultural exchange by staying with welcoming hosts around the world. No bookings, no fees—just genuine human connection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/browse">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 neon-border hover-glow">
                  Find a Stay
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline" className="text-lg px-8 glass hover-glow">
                  Become a Host
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="neon-text">How Travelfree Works</span>
            </h2>
            <p className="text-foreground/80 text-lg max-w-2xl mx-auto">
              Simple, authentic, and built on trust
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            <Card className="glass hover-glow transition-all duration-300 hover:scale-105 animate-slide-up">
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 neon-border">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-primary">Create Profile</h3>
                <p className="text-sm text-foreground/70">
                  Share your story, interests, and what makes you unique
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass hover-glow transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: '0.1s'}}>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4 border-2 border-secondary shadow-[0_0_10px_hsl(var(--secondary)/0.5)]">
                  <Sparkles className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-secondary">Browse Hosts</h3>
                <p className="text-sm text-foreground/70">
                  Discover welcoming hosts in destinations worldwide
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass hover-glow transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 border-2 border-accent shadow-[0_0_10px_hsl(var(--accent)/0.5)]">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-accent">Send Request</h3>
                <p className="text-sm text-foreground/70">
                  Connect with hosts and start a conversation
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass hover-glow transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: '0.3s'}}>
              <CardContent className="pt-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 neon-border">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-primary">Share Experience</h3>
                <p className="text-sm text-foreground/70">
                  Leave reviews and share photos from your journey
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.3),transparent_70%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="glass-strong max-w-3xl mx-auto p-12 rounded-2xl animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="neon-text">Ready to Start Your Journey?</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Join thousands of travelers and hosts creating meaningful connections around the globe
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-12 neon-border hover-glow">
                Join Travelfree Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/30 py-8 glass">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-semibold neon-text">Travelfree</span>
            </div>
            <p className="text-sm text-foreground/60">
              © 2024 Travelfree. Built on trust and community.
            </p>
            <div className="flex gap-6 text-sm text-foreground/60">
              <a href="#" className="hover:text-primary transition-colors hover-glow">About</a>
              <a href="#" className="hover:text-primary transition-colors hover-glow">Safety</a>
              <a href="#" className="hover:text-primary transition-colors hover-glow">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
