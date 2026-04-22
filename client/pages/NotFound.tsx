import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow flex items-center justify-center">
        <div className="container py-20 md:py-32">
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              <div className="text-6xl md:text-8xl font-bold text-primary/20">404</div>
              <h1>Page Not Found</h1>
              <p className="text-lg text-muted-foreground">
                Sorry, the page you're looking for doesn't exist. This might be a placeholder page that's still being developed. Let's get you back on track.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
