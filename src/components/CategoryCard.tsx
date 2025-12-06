interface CategoryCardProps {
  title: string;
  image: string;
}

const CategoryCard = ({ title, image }: CategoryCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-lg cursor-pointer">
      <div className="aspect-[4/3] relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
        
        {/* Decorative borders */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-2 right-2 w-12 h-12 text-red-600" viewBox="0 0 50 50">
            <path d="M25,5 Q30,10 35,5 Q40,10 35,15 Q40,20 35,25 Q30,20 25,25 Q20,20 15,25 Q10,20 15,15 Q10,10 15,5 Q20,10 25,5 Z" 
                  fill="currentColor" opacity="0.8"/>
          </svg>
          <svg className="absolute bottom-2 left-2 w-12 h-12 text-red-600" viewBox="0 0 50 50">
            <path d="M25,5 Q30,10 35,5 Q40,10 35,15 Q40,20 35,25 Q30,20 25,25 Q20,20 15,25 Q10,20 15,15 Q10,10 15,5 Q20,10 25,5 Z" 
                  fill="currentColor" opacity="0.8"/>
          </svg>
        </div>
        
        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
