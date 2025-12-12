const ColorBubbles = () => {
  const colors = [
    { name: 'Gold', color: 'bg-gold', hsl: 'hsl(43 80% 55%)' },
    { name: 'Blue', color: 'bg-navy', hsl: 'hsl(220 50% 25%)' },
    { name: 'Burgundy', color: 'bg-burgundy', hsl: 'hsl(345 60% 35%)' },
  ];

  return (
    <div className="flex items-center justify-center gap-4 md:gap-6">
      {colors.map((item, index) => (
        <div
          key={item.name}
          className="flex flex-col items-center gap-2 animate-fade-in"
          style={{ animationDelay: `${index * 0.2}s` }}
        >
          <div
            className={`w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full ${item.color} shadow-lg animate-float ring-2 ring-gold/30`}
            style={{ 
              animationDelay: `${index * 0.5}s`,
              boxShadow: `0 8px 25px -5px ${item.hsl.replace(')', ' / 0.4)')}`,
            }}
          />
          <span className="font-body text-xs md:text-sm text-muted-foreground uppercase tracking-wide">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ColorBubbles;
