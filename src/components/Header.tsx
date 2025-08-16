import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemsCount, onCartClick }: HeaderProps) => {
  console.log("Header renderizado con", cartItemsCount, "items en el carrito");

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🐱</span>
          <h1 className="text-2xl font-bold text-gray-800">Gatitos Store</h1>
        </div>
        
        <Button
          onClick={onCartClick}
          variant="outline"
          className="relative flex items-center space-x-2"
        >
          <ShoppingCart className="h-5 w-5" />
          <span>Carrito</span>
          {cartItemsCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
              {cartItemsCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
};