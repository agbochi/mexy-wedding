import { Heart } from 'lucide-react';

const FamilyNames = () => {
  return (
    <div className="text-center space-y-6 animate-fade-in">
      <p className="font-display text-lg md:text-xl text-muted-foreground italic">
        Together with their families
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {/* Bride's Family */}
        <div className="space-y-2">
          <p className="font-body text-sm uppercase tracking-widest text-gold">Bride's Family</p>
          <p className="font-heading text-lg md:text-xl text-foreground">
            Late Dr. John C. & Dr. Mrs. Patricia O. Attah
          </p>
        </div>
        
        {/* Groom's Family */}
        <div className="space-y-2">
          <p className="font-body text-sm uppercase tracking-widest text-gold">Groom's Family</p>
          <p className="font-heading text-lg md:text-xl text-foreground">
            Chief Engr. Gabriel & Lolo Caroline Nnaji
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-3 pt-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
        <Heart className="w-5 h-5 text-burgundy animate-pulse" fill="currentColor" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
      </div>
    </div>
  );
};

export default FamilyNames;
