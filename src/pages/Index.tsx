import { useState } from "react";
import { KittenCard } from "@/components/KittenCard";
import { ShoppingCart } from "@/components/ShoppingCart";
import { Header } from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

export interface Kitten {
  id: number;
  name: string;
  breed: string;
  age: string;
  price: number;
  image: string;
  description: string;
  personality: string[];
}

export interface CartItem extends Kitten {
  quantity: number;
}

const kittens: Kitten[] = [
  {
    id: 1,
    name: "Luna",
    breed: "Persa",
    age: "3 meses",
    price: 800,
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",
    description: "Una gatita persa muy cariñosa y juguetona",
    personality: ["Cariñosa", "Juguetona", "Tranquila"]
  },
  {
    id: 2,
    name: "Simba",
    breed: "Maine Coon",
    age: "4 meses",
    price: 1200,
    image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=300&fit=crop",
    description: "Un gatito Maine Coon grande y amigable",
    personality: ["Amigable", "Inteligente", "Activo"]
  },
  {
    id: 3,
    name: "Mimi",
    breed: "Siamés",
    age: "2 meses",
    price: 600,
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=300&fit=crop",
    description: "Una gatita siamesa muy vocal y cariñosa",
    personality: ["Vocal", "Cariñosa", "Curiosa"]
  },
  {
    id: 4,
    name: "Garfield",
    breed: "Británico de pelo corto",
    age: "5 meses",
    price: 900,
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop",
    description: "Un gatito británico muy relajado y dulce",
    personality: ["Relajado", "Dulce", "Independiente"]
  },
  {
    id: 5,
    name: "Nala",
    breed: "Bengalí",
    age: "3 meses",
    price: 1500,
    image: "https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=400&h=300&fit=crop",
    description: "Una gatita bengalí con hermosos patrones",
    personality: ["Energética", "Inteligente", "Aventurera"]
  },
  {
    id: 6,
    name: "Oliver",
    breed: "Ragdoll",
    age: "4 meses",
    price: 1100,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop",
    description: "Un gatito ragdoll muy tranquilo y cariñoso",
    personality: ["Tranquilo", "Cariñoso", "Dócil"]
  }
];

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();

  console.log("Tienda de gatitos cargada con", kittens.length, "gatitos disponibles");
  console.log("Estado actual del carrito:", cart);

  const addToCart = (kitten: Kitten) => {
    console.log("Agregando gatito al carrito:", kitten.name);
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === kitten.id);
      
      if (existingItem) {
        console.log("Gatito ya existe en el carrito, incrementando cantidad");
        return prevCart.map(item =>
          item.id === kitten.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        console.log("Nuevo gatito agregado al carrito");
        return [...prevCart, { ...kitten, quantity: 1 }];
      }
    });

    toast({
      title: "¡Gatito agregado!",
      description: `${kitten.name} ha sido agregado a tu carrito`,
    });
  };

  const removeFromCart = (kittenId: number) => {
    console.log("Removiendo gatito del carrito, ID:", kittenId);
    
    setCart(prevCart => prevCart.filter(item => item.id !== kittenId));
    
    toast({
      title: "Gatito removido",
      description: "El gatito ha sido removido de tu carrito",
    });
  };

  const updateQuantity = (kittenId: number, newQuantity: number) => {
    console.log("Actualizando cantidad del gatito ID:", kittenId, "nueva cantidad:", newQuantity);
    
    if (newQuantity === 0) {
      removeFromCart(kittenId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === kittenId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Header 
        cartItemsCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            🐱 Tienda de Gatitos 🐱
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Encuentra a tu compañero felino perfecto. Todos nuestros gatitos están sanos, 
            vacunados y listos para llenar tu hogar de amor y alegría.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {kittens.map((kitten) => (
            <KittenCard
              key={kitten.id}
              kitten={kitten}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        totalPrice={getTotalPrice()}
      />
    </div>
  );
};

export default Index;