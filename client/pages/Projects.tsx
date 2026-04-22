import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container">
            <h1 className="mb-8">My Projects</h1>
            <p className="text-lg text-muted-foreground mb-8">
              This page is coming soon! Continue prompting to fill in the Projects page with detailed case studies and project descriptions.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
