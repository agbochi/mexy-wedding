import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const weddingDate = new Date('2026-01-17T10:00:00').getTime();
  
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = weddingDate - now;
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };
  
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8">
      {timeBlocks.map((block, index) => (
        <div
          key={block.label}
          className="glass-card rounded-2xl p-4 md:p-6 lg:p-8 min-w-[80px] md:min-w-[100px] lg:min-w-[120px] text-center animate-fade-in gold-border"
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-gold mb-1 md:mb-2 tabular-nums">
            {String(block.value).padStart(2, '0')}
          </div>
          <div className="font-body text-xs md:text-sm text-muted-foreground uppercase tracking-widest">
            {block.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
