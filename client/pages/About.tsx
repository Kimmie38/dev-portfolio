import { Code2, Award, Lightbulb, Zap } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'I write maintainable, scalable code following best practices and design patterns.',
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Recognized for excellence in web and mobile development with multiple industry accolades.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Always exploring new technologies and methodologies to solve complex problems.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Building fast, efficient applications that provide excellent user experience.',
    },
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Frontend Developer',
      company: 'Tech Startup Inc',
      description: 'Started my journey building interactive web applications with React.',
    },
    {
      year: '2020',
      title: 'Full-Stack Developer',
      company: 'Digital Solutions Ltd',
      description: 'Transitioned to full-stack development, working with both frontend and backend technologies.',
    },
    {
      year: '2022',
      title: 'Senior Developer',
      company: 'Innovation Labs',
      description: 'Led development teams and architected large-scale applications for enterprise clients.',
    },
    {
      year: '2024',
      title: 'Freelance Developer',
      company: 'Independent',
      description: 'Now working independently, helping startups and businesses build their digital presence.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 border-b border-border">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="space-y-6 animate-fade-in">
                <h1>About Kim</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  I'm a passionate full-stack developer with 5+ years of experience building web and mobile applications. I specialize in creating beautiful, functional digital experiences that solve real-world problems.
                </p>
                <p className="text-lg text-muted-foreground">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I believe in continuous learning and pushing the boundaries of what's possible with modern web technologies.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-sm text-muted-foreground">Projects Delivered</p>
                  </div>
                  <div className="h-12 w-px bg-border"></div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">10+</p>
                    <p className="text-sm text-muted-foreground">Satisfied Clients</p>
                  </div>
                  <div className="h-12 w-px bg-border"></div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">3+</p>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative hidden md:block animate-slide-in" style={{ animationDelay: '200ms' }}>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border shadow-2xl group/image">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
                    alt="Kim - Full Stack Developer"
                    className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-float"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-20 md:py-32">
          <div className="container">
            <h2 className="mb-16 font-bold">What I Bring to the Table</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 md:py-32 bg-card border-y border-border">
          <div className="container">
            <h2 className="mb-16 font-bold">Experience Timeline</h2>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="relative animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-6 md:gap-8">
                    {/* Timeline marker */}
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-primary border-4 border-card mt-2"></div>
                      {index !== timeline.length - 1 && (
                        <div className="w-1 h-24 bg-gradient-to-b from-primary/50 to-transparent mt-4"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-3">
                          <p className="text-primary font-bold text-lg">{item.year}</p>
                          <h3 className="font-bold text-xl">{item.title}</h3>
                        </div>
                        <p className="text-primary/70 font-medium">{item.company}</p>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32">
          <div className="container text-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-bold">Let's Work Together</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to get in touch!
              </p>
            </div>
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group"
            >
              Contact Me
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
