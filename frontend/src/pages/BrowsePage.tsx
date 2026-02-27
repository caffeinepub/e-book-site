import { useState, useMemo, useEffect } from 'react';
import { BookOpen, SlidersHorizontal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import GenreFilterChips from '../components/GenreFilterChips';
import { useGetAllBooks } from '../hooks/useQueries';
import type { Book } from '../backend';

const ALL_GENRES = ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 'Fantasy', 'Biography', 'History'];

function getGenreFromUrl(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('genre') ?? '';
}

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>(getGenreFromUrl);

  const { data: allBooks = [], isLoading } = useGetAllBooks();

  // Re-sync genre if the URL changes (e.g. back/forward navigation)
  useEffect(() => {
    const onPopState = () => setSelectedGenre(getGenreFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const availableGenres = useMemo(() => {
    const genreSet = new Set(allBooks.map((b) => b.genre));
    return ALL_GENRES.filter((g) => genreSet.has(g));
  }, [allBooks]);

  const filteredBooks: Book[] = useMemo(() => {
    let result = allBooks;

    if (selectedGenre) {
      result = result.filter((b) => b.genre.toLowerCase() === selectedGenre.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
      );
    }

    return result;
  }, [allBooks, selectedGenre, searchQuery]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-accent text-sm font-medium uppercase tracking-wide mb-1">Our Collection</p>
        <h1 className="font-heading text-4xl font-bold text-foreground">Browse Library</h1>
        <p className="text-muted-foreground mt-2">
          {isLoading ? 'Loading…' : `${allBooks.length} book${allBooks.length !== 1 ? 's' : ''} available`}
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-card rounded-xl border border-border p-5 mb-8 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-1">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filter & Search</span>
        </div>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <div>
          <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Genre</p>
          <GenreFilterChips
            genres={availableGenres.length > 0 ? availableGenres : ALL_GENRES}
            selected={selectedGenre}
            onSelect={setSelectedGenre}
          />
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredBooks.length > 0 ? (
        <>
          {(searchQuery || selectedGenre) && (
            <p className="text-sm text-muted-foreground mb-4">
              Showing <span className="font-semibold text-foreground">{filteredBooks.length}</span> result{filteredBooks.length !== 1 ? 's' : ''}
              {selectedGenre && <> in <span className="font-semibold text-primary">{selectedGenre}</span></>}
              {searchQuery && <> for &ldquo;<span className="font-semibold text-foreground">{searchQuery}</span>&rdquo;</>}
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredBooks.map((book) => (
              <BookCard key={book.id.toString()} book={book} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-10 h-10 text-muted-foreground/50" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-foreground mb-2">No books found</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">
            {searchQuery || selectedGenre
              ? "Try adjusting your search or filter to find what you're looking for."
              : 'The library is being stocked. Please check back shortly.'}
          </p>
          {(searchQuery || selectedGenre) && (
            <button
              onClick={() => { setSearchQuery(''); setSelectedGenre(''); }}
              className="mt-4 text-primary text-sm font-medium hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
