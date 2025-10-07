import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Upload } from "lucide-react";
import { useState } from "react";

// Mock data
const mockPhotos = [
  { id: 1, image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800", likes: 234, user: "Anna K.", location: "Santorini" },
  { id: 2, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", likes: 189, user: "Marco R.", location: "Swiss Alps" },
  { id: 3, image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800", likes: 312, user: "Sarah L.", location: "Bali" },
  { id: 4, image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800", likes: 156, user: "David M.", location: "Iceland" },
  { id: 5, image: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800", likes: 278, user: "Emma W.", location: "Morocco" },
  { id: 6, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800", likes: 445, user: "Tom H.", location: "Thailand" },
];

const Community = () => {
  const [likedPhotos, setLikedPhotos] = useState<number[]>([]);
  
  const toggleLike = (id: number) => {
    setLikedPhotos(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };
  
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between animate-slide-up">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="neon-text">Travel Stories</span>
            </h1>
            <p className="text-foreground/70">Share your adventures and get inspired by others</p>
          </div>
          <Button className="bg-secondary hover:bg-secondary/90 neon-border hover-glow">
            <Upload className="h-4 w-4 mr-2" />
            Share Photo
          </Button>
        </div>
        
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {mockPhotos.map((photo, index) => (
            <Card 
              key={photo.id} 
              className="mb-4 break-inside-avoid overflow-hidden glass hover-glow transition-all duration-300 animate-slide-up"
              style={{animationDelay: `${index * 0.05}s`}}
            >
              <div className="relative group">
                <img 
                  src={photo.image} 
                  alt={`Travel photo from ${photo.location}`}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-semibold text-primary neon-text">{photo.location}</p>
                    <p className="text-sm text-foreground/80">by {photo.user}</p>
                  </div>
                </div>
              </div>
              <div className="p-3 flex items-center justify-between bg-card/50">
                <div className="flex items-center gap-2 text-sm text-foreground/70">
                  <span className="font-medium">{photo.user}</span>
                  <span>•</span>
                  <span className="text-primary/80">{photo.location}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleLike(photo.id)}
                  className="gap-1 hover-glow"
                >
                  <Heart 
                    className={`h-4 w-4 transition-all ${likedPhotos.includes(photo.id) ? 'fill-accent text-accent scale-110' : 'text-foreground/50'}`}
                  />
                  <span className="text-xs">
                    {photo.likes + (likedPhotos.includes(photo.id) ? 1 : 0)}
                  </span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Community;
