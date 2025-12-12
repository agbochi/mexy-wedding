import couple1 from '@/assets/couple-1.jpg';
import couple2 from '@/assets/couple-2.jpg';
import couple3 from '@/assets/couple-3.jpg';

const ImageCarousel = () => {
  const images = [couple1, couple2, couple3, couple1, couple2, couple3];

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background z-10" />
      
      {/* Scrolling images container */}
      <div className="flex animate-slide-left h-full">
        {images.map((src, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-screen h-full relative"
          >
            <img
              src={src}
              alt={`Couple moment ${index + 1}`}
              className="w-full h-full object-cover opacity-70"
            />
          </div>
        ))}
      </div>

      {/* Additional soft overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-background/30 z-10" />
    </div>
  );
};

export default ImageCarousel;
