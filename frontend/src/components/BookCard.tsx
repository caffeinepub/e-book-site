import { Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import { BookOpen } from 'lucide-react';
import type { Book } from '../backend';

interface BookCardProps {
  book: Book;
}

const GENRE_COLORS: Record<string, string> = {
  Fiction: 'bg-primary/10 text-primary border-primary/20',
  'Non-Fiction': 'bg-accent/15 text-accent-foreground border-accent/30',
  Mystery: 'bg-purple-100 text-purple-800 border-purple-200',
  Romance: 'bg-rose-100 text-rose-700 border-rose-200',
  'Sci-Fi': 'bg-blue-100 text-blue-700 border-blue-200',
  Fantasy: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  Biography: 'bg-amber-100 text-amber-800 border-amber-200',
  History: 'bg-orange-100 text-orange-700 border-orange-200',
};

function getGenreClass(genre: string): string {
  return GENRE_COLORS[genre] ?? 'bg-muted text-muted-foreground border-border';
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link
      to="/book/$id"
      params={{ id: book.id.toString() }}
      className="group block"
    >
      <article className="bg-card rounded-lg overflow-hidden border border-border shadow-book hover:shadow-book-hover transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        {/* Cover Image */}
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          {book.coverImageUrl ? (
            <img
              src={book.coverImageUrl}
              alt={`Cover of ${book.title}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          {/* Fallback */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 ${book.coverImageUrl ? 'hidden' : ''}`}>
            <BookOpen className="w-12 h-12 text-primary/50 mb-2" />
            <span className="text-xs text-muted-foreground text-center px-2 font-heading">{book.title}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          <div>
            <h3 className="font-heading font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {book.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{book.author}</p>
          </div>

          <div className="mt-auto pt-2 flex items-center justify-between">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getGenreClass(book.genre)}`}
            >
              {book.genre}
            </span>
            <span className="text-xs text-muted-foreground">{book.publishedYear.toString()}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
