import { useEffect, useState } from 'react';

const technologies = [
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'React Native', icon: '📱' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'Next.js', icon: '🗄️' },
  { name: 'Firebase', icon: '🔥' },
];

export default function TechStack() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="tech" className="py-20 md:py-32 border-t border-border">
      <div className="container">
        <div className="space-y-4 mb-16">
          <h2 className="font-bold">Tech Stack</h2>
          <p className="text-lg text-muted-foreground max-w-lg">
            I work with modern technologies to build scalable and performant applications.
          </p>
        </div>

        <div className="relative">
          {/* Animated background grid */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <div className="absolute top-10 left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Tech grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={tech.name}
                className={`group relative p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 cursor-pointer ${
                  isVisible ? 'animate-fade-in' : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                <div className="flex flex-col items-center space-y-3 text-center">
                  <span className="text-4xl group-hover:animate-bounce-slow transition-all">
                    {tech.icon}
                  </span>
                  <span className="font-semibold text-sm md:text-base text-foreground group-hover:text-primary transition-colors">
                    {tech.name}
                  </span>
                </div>

                {/* Animated border on hover */}
                <div className="absolute inset-0 rounded-xl border border-transparent bg-gradient-to-r from-primary/50 via-transparent to-accent/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
