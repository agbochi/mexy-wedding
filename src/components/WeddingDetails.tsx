import { MapPin, Clock, Church, PartyPopper } from 'lucide-react';

const WeddingDetails = () => {
  const details = [
    {
      icon: Church,
      title: 'Wedding Mass',
      location: 'Our Lady Seat of Wisdom Catholic Church',
      address: 'Green Field Estate, Ago, Lagos',
      time: '10:00 AM',
    },
    {
      icon: PartyPopper,
      title: 'Reception',
      location: 'Envogue Event Centre',
      address: 'Ago Palace Way, Lagos',
      time: 'Immediately After Mass',
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-4xl mx-auto">
      {details.map((detail, index) => (
        <div
          key={detail.title}
          className="glass-card rounded-2xl p-6 lg:p-8 text-center group hover:border-gold/50 transition-all duration-500 animate-fade-in-up gold-border"
          style={{ animationDelay: `${index * 0.2}s` }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors duration-300">
            <detail.icon className="w-7 h-7 text-gold" />
          </div>
          
          <h3 className="font-heading text-xl lg:text-2xl text-foreground mb-3">
            {detail.title}
          </h3>
          
          <div className="space-y-2">
            <p className="font-body text-foreground/90 font-medium">
              {detail.location}
            </p>
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="font-body text-sm">{detail.address}</span>
            </div>
            <div className="flex items-center justify-center gap-1 text-gold">
              <Clock className="w-4 h-4" />
              <span className="font-body text-sm font-medium">{detail.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeddingDetails;
