import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Book, BookInput } from '../backend';

// ── Query Keys ──────────────────────────────────────────────────────────────
export const QUERY_KEYS = {
  allBooks: ['books'] as const,
  book: (id: bigint) => ['books', id.toString()] as const,
  searchTitle: (term: string) => ['books', 'search', 'title', term] as const,
  searchAuthor: (term: string) => ['books', 'search', 'author', term] as const,
  filterGenre: (genre: string) => ['books', 'genre', genre] as const,
};

// ── Get All Books ────────────────────────────────────────────────────────────
export function useGetAllBooks() {
  const { actor, isFetching } = useActor();

  return useQuery<Book[]>({
    queryKey: QUERY_KEYS.allBooks,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBooks();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 2,
  });
}

// ── Get Single Book ──────────────────────────────────────────────────────────
export function useGetBook(bookId: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Book | null>({
    queryKey: QUERY_KEYS.book(bookId ?? BigInt(0)),
    queryFn: async () => {
      if (!actor || bookId === null) return null;
      try {
        return await actor.getBook(bookId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && bookId !== null,
    staleTime: 1000 * 60 * 5,
  });
}

// ── Search by Title ──────────────────────────────────────────────────────────
export function useSearchBooksByTitle(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Book[]>({
    queryKey: QUERY_KEYS.searchTitle(searchTerm),
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchBooksByTitle(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.length > 0,
    staleTime: 1000 * 30,
  });
}

// ── Search by Author ─────────────────────────────────────────────────────────
export function useSearchBooksByAuthor(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Book[]>({
    queryKey: QUERY_KEYS.searchAuthor(searchTerm),
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchBooksByAuthor(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.length > 0,
    staleTime: 1000 * 30,
  });
}

// ── Filter by Genre ──────────────────────────────────────────────────────────
export function useFilterBooksByGenre(genre: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Book[]>({
    queryKey: QUERY_KEYS.filterGenre(genre),
    queryFn: async () => {
      if (!actor) return [];
      return actor.filterBooksByGenre(genre);
    },
    enabled: !!actor && !isFetching && genre.length > 0,
    staleTime: 1000 * 60,
  });
}

// ── Add Book (seed / admin) ──────────────────────────────────────────────────
export function useAddBook() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookData: BookInput) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addBook(bookData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.allBooks });
    },
  });
}
