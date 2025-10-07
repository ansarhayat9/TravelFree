import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Star } from "lucide-react";

// Mock data
const mockListings = [
  {
    id: 1,
    host: "Maria Garcia",
    location: "Barcelona, Spain",
    title: "Cozy Apartment in Gothic Quarter",
    roomType: "Private Room",
    rating: 4.9,
    reviews: 47,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    available: true,
  },
  {
    id: 2,
    host: "Kenji Tanaka",
    location: "Tokyo, Japan",
    title: "Traditional House near Shibuya",
    roomType: "Shared Room",
    rating: 4.8,
    reviews: 32,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    available: true,
  },
  {
    id: 3,
    host: "Sophie Laurent",
    location: "Paris, France",
    title: "Charming Studio in Montmartre",
    roomType: "Private Room",
    rating: 5.0,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    available: true,
  },
];

const Browse = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold mb-2">
            <span className="neon-text">Discover Homes Worldwide</span>
          </h1>
          <p className="text-foreground/70">Connect with welcoming hosts and experience authentic travel</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockListings.map((listing, index) => (
            <Card 
              key={listing.id} 
              className="glass overflow-hidden hover-glow hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={listing.image} 
                  alt={listing.title}
                  className="h-full w-full object-cover transition-transform hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg text-foreground">{listing.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1 text-primary/80">
                      <MapPin className="h-3 w-3" />
                      {listing.location}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="flex items-center gap-1 bg-primary/20 text-primary border-primary/30">
                    <Star className="h-3 w-3 fill-current" />
                    {listing.rating}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-foreground/70">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {listing.roomType}
                  </div>
                  <span>•</span>
                  <span>{listing.reviews} reviews</span>
                </div>
                <p className="text-sm text-foreground/60 mt-2">Host: {listing.host}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90 neon-border hover-glow">
                  Send Request
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Browse;
