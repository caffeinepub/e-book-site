import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, BookOpen, Calendar, User, Tag, ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetBook } from '../hooks/useQueries';

export default function BookDetailPage() {
  const { id } = useParams({ from: '/book/$id' });
  const bookId = BigInt(id);
  const { data: book, isLoading, isError } = useGetBook(bookId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-5xl">
        <Skeleton className="h-5 w-24 mb-8" />
        <div className="flex flex-col md:flex-row gap-10">
          <Skeleton className="w-full md:w-64 aspect-[2/3] rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-11 w-40" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !book) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center max-w-5xl">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-10 h-10 text-muted-foreground/50" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Book Not Found</h2>
        <p className="text-muted-foreground mb-6">This book doesn&apos;t exist or may have been removed.</p>
        <Button asChild variant="outline">
          <Link to="/browse">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Browse
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-5xl animate-fade-in">
      {/* Back Link */}
      <Link
        to="/browse"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Browse
      </Link>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Cover */}
        <div className="flex-shrink-0 w-full md:w-56 lg:w-64">
          <div className="rounded-xl overflow-hidden shadow-book-hover border border-border aspect-[2/3] bg-muted">
            {book.coverImageUrl ? (
              <img
                src={book.coverImageUrl}
                alt={`Cover of ${book.title}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const next = (e.target as HTMLImageElement).nextElementSibling;
                  if (next) next.classList.remove('hidden');
                }}
              />
            ) : null}
            <div
              className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 ${
                book.coverImageUrl ? 'hidden' : ''
              }`}
            >
              <BookOpen className="w-16 h-16 text-primary/40 mb-3" />
              <span className="text-sm text-muted-foreground text-center px-4 font-heading">{book.title}</span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          {/* Genre Badge */}
          <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">
            {book.genre}
          </Badge>

          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight mb-2">
            {book.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-3 mb-6">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-primary/60" />
              <span className="font-medium text-foreground">{book.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary/60" />
              {book.publishedYear.toString()}
            </span>
            <span className="flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-primary/60" />
              {book.genre}
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Description */}
          <div className="mb-8">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-3">About this Book</h2>
            <p className="text-foreground/80 leading-relaxed text-base">{book.description}</p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3">
            {book.downloadUrl && (
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-book"
              >
                <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer">
                  <BookOpen className="mr-2 w-4 h-4" />
                  Read Now
                  <ExternalLink className="ml-2 w-3.5 h-3.5 opacity-70" />
                </a>
              </Button>
            )}
            {book.downloadUrl && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/5"
              >
                <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer" download>
                  <Download className="mr-2 w-4 h-4" />
                  Download
                </a>
              </Button>
            )}
          </div>

          {/* Additional Info Card */}
          <div className="mt-8 bg-muted/50 rounded-xl border border-border p-5">
            <h3 className="font-heading font-semibold text-foreground text-sm mb-3 uppercase tracking-wide">
              Book Details
            </h3>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Author</dt>
                <dd className="font-medium text-foreground mt-0.5">{book.author}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Genre</dt>
                <dd className="font-medium text-foreground mt-0.5">{book.genre}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Published</dt>
                <dd className="font-medium text-foreground mt-0.5">{book.publishedYear.toString()}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Format</dt>
                <dd className="font-medium text-foreground mt-0.5">E-Book</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
