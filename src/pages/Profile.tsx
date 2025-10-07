import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Star, Languages, Home, MessageSquare } from "lucide-react";

const Profile = () => {
  // Mock user data
  const user = {
    name: "Alex Johnson",
    location: "San Francisco, USA",
    joinedDate: "January 2024",
    bio: "Passionate traveler and culture enthusiast. Love meeting new people and sharing stories from around the world.",
    languages: ["English", "Spanish", "French"],
    interests: ["Photography", "Hiking", "Cooking", "Art"],
    rating: 4.9,
    reviews: 23,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  };
  
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <Card className="mb-8 glass-strong animate-slide-up">
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <Avatar className="h-24 w-24 ring-2 ring-primary/50">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary/20 text-primary">AJ</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-1 neon-text">{user.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mb-3 text-foreground/70">
                      <MapPin className="h-4 w-4" />
                      {user.location}
                    </CardDescription>
                    <div className="flex items-center gap-4 mb-3">
                      <Badge variant="secondary" className="flex items-center gap-1 bg-primary/20 text-primary border-primary/30">
                        <Star className="h-3 w-3 fill-current" />
                        {user.rating} ({user.reviews} reviews)
                      </Badge>
                      <span className="text-sm text-foreground/60">
                        Member since {user.joinedDate}
                      </span>
                    </div>
                  </div>
                  <Button className="neon-border hover-glow">Edit Profile</Button>
                </div>
                <p className="text-foreground/70 mb-4">{user.bio}</p>
                <div className="flex items-center gap-2 mb-2">
                  <Languages className="h-4 w-4 text-secondary" />
                  <span className="text-sm text-foreground/70">
                    {user.languages.join(", ")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {user.interests.map((interest) => (
                    <Badge key={interest} variant="outline" className="border-primary/30 text-primary/80 hover-glow">{interest}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
        
        <Tabs defaultValue="hosting" className="space-y-4">
          <TabsList className="glass">
            <TabsTrigger value="hosting" className="flex items-center gap-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              <Home className="h-4 w-4" />
              My Hosting
            </TabsTrigger>
            <TabsTrigger value="trips" className="flex items-center gap-2 data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">
              <MapPin className="h-4 w-4" />
              My Trips
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2 data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
              <Star className="h-4 w-4" />
              Reviews
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="hosting" className="space-y-4">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-primary">Your Hosting Listings</CardTitle>
                <CardDescription className="text-foreground/70">Manage your accommodation offers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Home className="h-12 w-12 text-primary mx-auto mb-4 animate-glow" />
                  <p className="text-foreground/70 mb-4">You haven't created any listings yet</p>
                  <Button className="bg-primary hover:bg-primary/90 neon-border hover-glow">Create Listing</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="trips" className="space-y-4">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-secondary">Your Travel Requests</CardTitle>
                <CardDescription className="text-foreground/70">View your stay requests and bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-secondary mx-auto mb-4 animate-glow" />
                  <p className="text-foreground/70 mb-4">No travel requests yet</p>
                  <Button className="bg-secondary hover:bg-secondary/90 neon-border hover-glow">Browse Hosts</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="space-y-4">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-accent">Reviews & Ratings</CardTitle>
                <CardDescription className="text-foreground/70">What others say about you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Star className="h-12 w-12 text-accent mx-auto mb-4 animate-glow" />
                  <p className="text-foreground/70">No reviews yet</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;
