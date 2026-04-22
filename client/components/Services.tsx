import { Code2, Smartphone, Zap, Users, Rocket, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies like React, Vue, and Node.js.',
    features: ['Responsive Design', 'Performance Optimization', 'SEO Ready'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps using React Native and Flutter for iOS and Android.',
    features: ['iOS & Android', 'Firebase Integration', 'Real-time Sync'],
  },
  {
    icon: Zap,
    title: 'Performance & Optimization',
    description: 'Making your apps lightning-fast with code optimization, caching, and best practices.',
    features: ['Speed Optimization', 'Load Time Reduction', 'Performance Audit'],
  },
  {
    icon: Users,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love. Accessibility and design systems included.',
    features: ['Figma Design', 'Design Systems', 'User Testing'],
  },
  {
    icon: Rocket,
    title: 'Deployment & DevOps',
    description: 'Full-stack deployment solutions with CI/CD pipelines, Docker, and cloud infrastructure.',
    features: ['AWS/GCP/Azure', 'Docker & K8s', 'CI/CD Pipelines'],
  },
  {
    icon: TrendingUp,
    title: 'Consulting & Strategy',
    description: 'Technical consulting to help you choose the right tech stack and architecture for your project.',
    features: ['Tech Stack', 'Architecture', 'Code Review'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow"></div>
      </div>

      <div className="container">
        <div className="space-y-4 mb-16 text-center">
          <h2 className="font-bold mx-auto max-w-2xl">Services & Solutions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive services to bring your digital vision to life, from concept to production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative animate-fade-in"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Card with hover glow */}
                <div className="relative p-8 rounded-xl border border-border bg-card/50 hover:bg-card transition-all duration-300 h-full hover:border-primary/50 hover:shadow-xl hover:-translate-y-2 overflow-hidden">
                  {/* Animated background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Animated border glow on hover */}
                  <div className="absolute inset-0 rounded-xl border border-gradient-to-r from-primary/0 via-primary/50 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Content */}
                  <div className="relative space-y-4">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-8 h-8" />
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 pt-4">
                      {service.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="text-xs text-muted-foreground flex items-center gap-2 group-hover:text-foreground transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-lg"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
