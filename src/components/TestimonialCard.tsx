interface TestimonialCardProps {
  image: string;
  text: string;
}

const TestimonialCard = ({ image, text }: TestimonialCardProps) => {
  return (
    <div className="bg-background rounded-lg overflow-hidden shadow-lg">
      <div className="aspect-square">
        <img 
          src={image} 
          alt="Customer feedback"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <p className="text-foreground leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
