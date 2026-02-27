import { useEffect } from 'react';
import { useGetAllBooks, useAddBook } from '../hooks/useQueries';
import { SEED_BOOKS } from '../lib/seedBooks';

/**
 * Invisible component that seeds the backend with sample books
 * if the catalog is empty. Renders nothing.
 */
export default function SeedBooksButton() {
  const { data: books, isLoading } = useGetAllBooks();
  const addBook = useAddBook();

  useEffect(() => {
    if (isLoading || addBook.isPending) return;
    if (books && books.length === 0) {
      // Seed sequentially to avoid overwhelming the canister
      const seedNext = async (index: number) => {
        if (index >= SEED_BOOKS.length) return;
        try {
          await addBook.mutateAsync(SEED_BOOKS[index]);
          await seedNext(index + 1);
        } catch {
          // Silently ignore seed errors
        }
      };
      seedNext(0);
    }
  }, [books, isLoading]);

  return null;
}
