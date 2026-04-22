import { useEffect, useState } from 'react';

interface StatProps {
  value: number;
  label: string;
  suffix?: string;
}

function Counter({ value, label, suffix = '' }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [ref, setRef] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    });

    if (ref) observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = value / 50;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div
      ref={setRef}
      className="group text-center space-y-2 p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
    >
      <div className="text-4xl md:text-5xl font-bold text-primary group-hover:text-primary/80 transition-colors">
        {count}
        <span className="text-3xl md:text-4xl">{suffix}</span>
      </div>
      <p className="text-muted-foreground font-medium text-sm">{label}</p>
      <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary to-accent transition-all duration-500 rounded-full"></div>
    </div>
  );
}

export default function AnimatedStats() {
  const stats: StatProps[] = [
    { value: 40, label: 'Projects Completed', suffix: '+' },
    { value: 30, label: 'Satisfied Clients', suffix: '+' },
    { value: 500, label: 'GitHub Stars', suffix: '+' },
    { value: 5, label: 'Years Experience', suffix: '+' },
  ];

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '0s' }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container">
        <div className="mb-16 text-center space-y-4">
          <h2 className="font-bold">By The Numbers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Metrics that showcase the impact and scale of my work.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Counter value={stat.value} label={stat.label} suffix={stat.suffix} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
