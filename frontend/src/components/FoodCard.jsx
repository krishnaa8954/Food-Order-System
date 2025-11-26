import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';

const FoodCard = ({ id, name, description, price, rating, image }) => {
  const { addToCart, likes, toggleLike } = useCart();
  const isLiked = likes.includes(id);

  const handleAddToCart = () => {
    addToCart({ id, name, price, image });
  };

  return (
    <div className="card-food group animate-fade-in rounded-3xl border-none bg-card/50 backdrop-blur-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
      <div className="relative overflow-hidden rounded-t-3xl">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button variant="secondary" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Quick View
          </Button>
        </div>
        <button
          onClick={() => toggleLike(id)}
          className={cn(
            "absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm heart-animate hover:shadow-glow z-10",
            isLiked && "bg-secondary text-white"
          )}
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-colors",
              isLiked ? "fill-white text-white" : "text-secondary"
            )}
          />
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-display font-bold text-foreground leading-tight group-hover:text-primary transition-colors">{name}</h3>
          <div className="flex items-center space-x-1 bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            <span className="text-sm font-bold text-foreground">{rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ${price.toFixed(2)}
          </span>
          <Button
            onClick={handleAddToCart}
            size="lg"
            className="rounded-xl bg-gradient-to-r from-primary to-secondary hover:shadow-glow hover:scale-105 transition-all duration-300 font-semibold px-6"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
