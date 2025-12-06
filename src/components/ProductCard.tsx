import { Badge } from "./ui/badge";

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  originalPrice: string;
  discount: string;
  soldOut?: boolean;
}

const ProductCard = ({ 
  image, 
  title, 
  price, 
  originalPrice, 
  discount,
  soldOut = false 
}: ProductCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <Badge 
          className={`absolute top-3 left-3 z-10 ${soldOut ? 'bg-brand-brown' : 'bg-brand-navy'} text-white`}
        >
          {soldOut ? 'Sold out' : `Save ${discount}`}
        </Badge>
        <div className="aspect-square">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>
      <h3 className="font-medium text-foreground mb-2 line-clamp-2">{title}</h3>
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-foreground">{price}</span>
        <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
      </div>
    </div>
  );
};

export default ProductCard;
