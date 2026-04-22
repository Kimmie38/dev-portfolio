import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Founder, TechStart Inc',
    content: 'Kim transformed our vision into reality. The technical expertise and attention to detail were exceptional.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'CTO, Digital Solutions',
    content: 'Working with Kim was a game-changer for our product. The code quality and architecture are outstanding.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  },
  {
    name: 'Emma Wilson',
    role: 'Product Manager, CloudApp',
    content: 'Delivered on time, exceeded expectations, and brought creative solutions to every challenge.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-card border-y border-border relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-bounce-slow"></div>
      </div>

      <div className="container">
        <div className="space-y-4 mb-16 text-center">
          <h2 className="font-bold">Client Testimonials</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real feedback from amazing clients I've had the pleasure to work with.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative p-8 rounded-xl border border-border bg-background hover:border-primary/50 hover:bg-card transition-all duration-300 h-full hover:-translate-y-2 overflow-hidden">
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative space-y-4">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-primary/30 group-hover:border-primary transition-colors"
                    />
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-lg"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
