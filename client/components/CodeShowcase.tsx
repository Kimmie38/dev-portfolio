import { Github, Star, GitBranch, ExternalLink } from 'lucide-react';

const repositories = [
  {
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management',
    stars: 328,
    language: 'TypeScript',
    url: 'https://github.com/Kimmie38/KasuwanGizo.git',
  },
  {
    name: 'Design System',
    description: 'Comprehensive React component library with 50+ components',
    stars: 256,
    language: 'React',
    url: 'https://github.com',
  },
  {
    name: 'Mobile App Template',
    description: 'Production-ready React Native starter with Firebase integration',
    stars: 189,
    language: 'JavaScript',
    url: 'https://github.com/Kimmie38/Clean-City',
  },
  {
    name: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with data visualization',
    stars: 145,
    language: 'React',
    url: 'https://github.com/Kimmie38/train-master.git',
  },
];

export default function CodeShowcase() {
  return (
    <section id="code" className="py-20 md:py-32 bg-card border-y border-border">
      <div className="container">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/10 text-primary">
              <Github className="w-8 h-8" />
            </div>
            <h2 className="font-bold">Check My Code</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-lg">
            Explore my open-source projects and contributions on GitHub. I'm passionate about writing clean, maintainable code and contributing to the developer community.
          </p>
        </div>

        {/* Repository Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {repositories.map((repo, index) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-xl border border-border bg-background hover:border-primary/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{
                animation: `fade-in 0.6s ease-out ${index * 100}ms both`,
              }}
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative p-6 space-y-4">
                {/* Title and icon */}
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors pr-4">
                    {repo.name}
                  </h3>
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all transform group-hover:scale-110">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm">
                  {repo.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary font-medium text-xs">
                      {repo.language}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{repo.stars}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground group-hover:text-primary transition-colors">
                    <GitBranch className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Hover border glow effect */}
              <div className="absolute inset-0 rounded-xl border border-transparent bg-gradient-to-r from-primary/50 via-transparent to-accent/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
            </a>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://github.com/Kimmie38"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group"
          >
            <Github className="w-5 h-5 mr-2" />
            Visit My GitHub
            <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
          >
            Collaborate with Me
          </a>
        </div>
      </div>
    </section>
  );
}
