import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Smartphone, Palette, ExternalLink, Zap, Award, Lightbulb } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import TechStack from '@/components/TechStack';
import CodeShowcase from '@/components/CodeShowcase';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import AnimatedStats from '@/components/AnimatedStats';
import FloatingTech from '@/components/FloatingTech';

export default function Index() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack React & Node.js platform with payment integration and real-time inventory management.',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&h=400&fit=crop',
      link: 'https://kasuwan-gizo.netlify.app',
    },
    {
      id: 2,
      title: 'DataBase Admin Dashboard',
      description: 'Admin dashboard for managing database records with Next.js, Tailwind CSS, and Node.js backend.',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
      link: 'https://train-master.netlify.app',
    },
    {
      id: 3,
      title: 'Earning Platform ',
      description: 'Comprehensive React component library with Tailwind CSS and TypeScript for enterprise applications.',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      link: 'https://grapper.net',
    },
  ];

  const skills = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'React, Vue, TypeScript, Node.js, Express, and modern JavaScript frameworks.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'React Native, Flutter, iOS, and Android native development with cross-platform expertise.',
    },
    {
      icon: Code2,
      title: 'Backend Development',
      description: 'Node.js, Express, and database management with PostgreSQL and MongoDB.',
    },
  ];

  const stats = [
    { label: 'Projects Completed', value: '15+' },
    { label: 'Years Experience', value: '3+' },
    { label: 'Happy Clients', value: '10+' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative py-20 md:py-40 overflow-hidden">
          {/* Animated background elements */}

          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-2">
                  <p className="text-primary font-semibold text-lg flex items-center gap-2">
                    Welcome to my portfolio
                  </p>
                  <h1 className="leading-tight">
                    Full-Stack Developer & Designer
                  </h1>
                </div>
                <p className="text-lg text-muted-foreground max-w-lg">
                  I craft beautiful, functional digital experiences that solve real problems. Specialized in web and mobile development with a passion for clean code and stunning design.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group"
                  >
                    View My Work
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="mailto:hello@example.com"
                    className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Get in Touch
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-8">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="space-y-1 animate-fade-in"
                      style={{ animationDelay: `${500 + index * 100}ms` }}
                    >
                      <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative hidden md:block animate-slide-in" style={{ animationDelay: '200ms' }}>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border shadow-2xl hover:shadow-primary/50 transition-shadow duration-300 group/image">
                  <img
                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop"
                    alt="Developer workspace"
                    className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-500"
                  />
                  {/* Floating decoration */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-float"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="relative py-20 md:py-32 border-b border-border">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="space-y-6 animate-fade-in">
                <h2 className="font-bold">About Kim</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a passionate full-stack developer with 3+ years of experience building web and mobile applications. I specialize in creating beautiful, functional digital experiences that solve real-world problems.
                </p>
                <p className="text-base text-muted-foreground">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I believe in continuous learning and pushing the boundaries of what's possible with modern web technologies.
                </p>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Projects Delivered</p>
                  </div>
                  <div className="h-12 w-px bg-border"></div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">3+</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Years Experience</p>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative hidden md:block animate-slide-in" style={{ animationDelay: '200ms' }}>
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border shadow-2xl group/image">
                  <img
                    src="./images/Image.png"
                    alt="Kim - Full Stack Developer"
                    className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-float"></div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-16 grid md:grid-cols-3 gap-6">
              {[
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
              ].map((item, index) => {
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

        {/* Featured Projects */}
        <section id="projects" className="py-20 md:py-32 bg-card border-y border-border">
          <div className="container">
            <div className="space-y-4 mb-16">
              <h2 className="font-bold">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-lg">
                A selection of recent projects that showcase my skills and experience across web and mobile development.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="group rounded-xl border border-border bg-background hover:border-primary/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all group/link"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover/link:opacity-100 transition-all" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 md:py-32">
          <div className="container">
            <div className="space-y-4 mb-16">
              <div className="flex items-center gap-3">
                <span className="text-3xl animate-pulse">✨</span>
                <h2 className="font-bold">Core Competencies</h2>
              </div>
              <p className="text-lg text-muted-foreground max-w-lg">
                I specialize in building scalable, high-performance applications with modern technologies and best practices.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={index}
                    className="group p-8 rounded-xl border border-border hover:border-primary/50 hover:bg-card transition-all duration-300 hover:shadow-lg animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">
                      {skill.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {skill.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <TechStack />
        <CodeShowcase />

        <Services />

        <AnimatedStats />

        <Testimonials />

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-card to-background border-t border-border relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-8 animate-slide-up">
              <div className="space-y-4">
                <h2 className="font-bold">Let's Build Something Amazing</h2>
                <p className="text-lg text-muted-foreground">
                  I'm always excited to collaborate on new projects. Whether you have an idea, need technical consulting, or want to discuss your next big project, let's talk.
                </p>
              </div>

              {/* Animated buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 group hover:-translate-y-1"
                >
                  <span>Let's Connect</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 group"
                >
                  <span>See My Work</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Social proof */}
              <div className="pt-8 space-y-4">
                <p className="text-sm text-muted-foreground">Available for:</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {['Full-time roles', 'Freelance projects', 'Consulting', 'Technical reviews'].map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
