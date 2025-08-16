import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Kitten } from "@/pages/Index";

interface KittenCardProps {
  kitten: Kitten;
  onAddToCart: (kitten: Kitten) => void;
}

export const KittenCard = ({ kitten, onAddToCart }: KittenCardProps) => {
  console.log("Renderizando tarjeta para el gatito:", kitten.name);

  const handleAddToCart = () => {
    console.log("Botón de agregar al carrito clickeado para:", kitten.name);
    onAddToCart(kitten);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="relative">
        <img
          src={kitten.image}
          alt={kitten.name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            console.error("Error cargando imagen para", kitten.name);
            e.currentTarget.src = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop";
          }}
        />
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
        >
          <Heart className="h-4 w-4 text-pink-500" />
        </Button>
      </div>
      
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold text-gray-800">
            {kitten.name}
          </CardTitle>
          <span className="text-2xl font-bold text-pink-600">
            ${kitten.price}
          </span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>{kitten.breed}</span>
          <span>•</span>
          <span>{kitten.age}</span>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-gray-600 mb-3">{kitten.description}</p>
        <div className="flex flex-wrap gap-1">
          {kitten.personality.map((trait, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {trait}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button
          onClick={handleAddToCart}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Adoptar
        </Button>
      </CardFooter>
    </Card>
  );
};