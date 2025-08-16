import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CartItem } from "@/pages/Index";
import { useToast } from "@/hooks/use-toast";

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (kittenId: number) => void;
  onUpdateQuantity: (kittenId: number, newQuantity: number) => void;
  totalPrice: number;
}

export const ShoppingCart = ({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  totalPrice
}: ShoppingCartProps) => {
  const { toast } = useToast();

  console.log("Carrito de compras renderizado, items:", cartItems.length);
  console.log("Total del carrito: $", totalPrice);

  const handleCheckout = () => {
    console.log("Iniciando proceso de checkout");
    toast({
      title: "¡Gracias por tu adopción!",
      description: `Has adoptado ${cartItems.length} gatito(s) por un total de $${totalPrice}. ¡Pronto tendrás nuevos compañeros felinos!`,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="text-2xl font-bold">🛒 Tu Carrito de Adopción</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🐱</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Tu carrito está vacío
            </h3>
            <p className="text-gray-500">
              ¡Agrega algunos gatitos adorables para adoptar!
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.breed} • {item.age}</p>
                    <p className="font-bold text-pink-600">${item.price}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-semibold">Total:</span>
                <span className="text-2xl font-bold text-pink-600">
                  ${totalPrice}
                </span>
              </div>
              
              <Button
                onClick={handleCheckout}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white text-lg py-3"
              >
                Proceder con la Adopción 🐾
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};