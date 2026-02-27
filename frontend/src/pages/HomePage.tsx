import { useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import BookCard from '../components/BookCard';
import GenreFilterChips from '../components/GenreFilterChips';
import { useGetAllBooks } from '../hooks/useQueries';
import type { Book } from '../backend';

const GENRES = ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 'Fantasy'];

export default function HomePage() {
  const { data: books = [], isLoading } = useGetAllBooks();

  const featuredBooks: Book[] = useMemo(() => {
    if (!books.length) return [];
    const seen = new Set<string>();
    const featured: Book[] = [];
    for (const book of books) {
      if (!seen.has(book.genre)) {
        seen.add(book.genre);
        featured.push(book);
      }
      if (featured.length >= 6) break;
    }
    if (featured.length < 6) {
      for (const book of books) {
        if (!featured.includes(book)) {
          featured.push(book);
          if (featured.length >= 6) break;
        }
      }
    }
    return featured;
  }, [books]);

  const availableGenres = useMemo(() => {
    const genreSet = new Set(books.map((b) => b.genre));
    return GENRES.filter((g) => genreSet.has(g));
  }, [books]);

  return (
    <div className="animate-fade-in">
      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden min-h-[420px] md:min-h-[500px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/generated/hero-banner.dim_1440x500.png)' }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-accent text-sm font-medium tracking-wide uppercase">
                Your Digital Library
              </span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4">
              Discover Your Next
              <span className="block italic text-accent">Great Read</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              Explore thousands of e-books across every genre. From timeless classics to modern
              masterpieces — your next adventure is just a page away.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-book font-semibold">
                <Link to="/browse">
                  Browse Library
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 backdrop-blur-sm"
              >
                <Link to="/browse">Explore Genres</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
            {[
              { label: 'Books Available', value: books.length > 0 ? `${books.length}+` : '…' },
              { label: 'Genres', value: availableGenres.length > 0 ? availableGenres.length : '…' },
              { label: 'Free to Read', value: '100%' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold">{stat.value}</p>
                <p className="text-primary-foreground/70 text-sm mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-accent text-sm font-medium uppercase tracking-wide mb-1">Handpicked for You</p>
            <h2 className="font-heading text-3xl font-bold text-foreground">Featured Books</h2>
          </div>
          <Link
            to="/browse"
            className="hidden sm:flex items-center gap-1.5 text-primary text-sm font-medium hover:gap-2.5 transition-all"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[2/3] rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : featuredBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredBooks.map((book) => (
              <BookCard key={book.id.toString()} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Loading your library…</p>
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline">
            <Link to="/browse">View All Books</Link>
          </Button>
        </div>
      </section>

      {/* ── Browse by Genre ── */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-accent text-sm font-medium uppercase tracking-wide mb-1">Find Your Style</p>
            <h2 className="font-heading text-3xl font-bold text-foreground">Browse by Genre</h2>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
              Whether you love thrilling mysteries or sweeping romances, we have something for every reader.
            </p>
          </div>

          <div className="flex justify-center">
            <GenreFilterChips
              genres={availableGenres.length > 0 ? availableGenres : GENRES}
              selected=""
              onSelect={(genre) => {
                if (genre) {
                  window.location.href = `/browse?genre=${encodeURIComponent(genre)}`;
                }
              }}
            />
          </div>

          {/* Genre Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
            {(availableGenres.length > 0 ? availableGenres : GENRES).map((genre) => {
              const genreBooks = books.filter((b) => b.genre === genre);
              return (
                <a
                  key={genre}
                  href={`/browse?genre=${encodeURIComponent(genre)}`}
                  className="group bg-card rounded-xl border border-border p-5 text-center hover:border-primary/40 hover:shadow-book transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-heading font-semibold text-foreground text-sm">{genre}</p>
                  {genreBooks.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {genreBooks.length} book{genreBooks.length !== 1 ? 's' : ''}
                    </p>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-10 text-center text-primary-foreground shadow-book">
          <h2 className="font-heading text-3xl font-bold mb-3">Ready to Start Reading?</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
            Dive into our curated collection of e-books. No subscription needed — just pure reading pleasure.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-sm">
            <Link to="/browse">
              Start Exploring <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
