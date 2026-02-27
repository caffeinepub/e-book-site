import type { BookInput } from '../backend';

export const SEED_BOOKS: BookInput[] = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8432472-L.jpg',
    description:
      'Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former lover, Daisy Buchanan.',
    publishedYear: BigInt(1925),
    downloadUrl: 'https://www.gutenberg.org/ebooks/64317',
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8739161-L.jpg',
    description:
      'The story follows the main character Elizabeth Bennet as she deals with issues of manners, upbringing, morality, education, and marriage in the society of the landed gentry of early 19th-century England.',
    publishedYear: BigInt(1813),
    downloadUrl: 'https://www.gutenberg.org/ebooks/1342',
  },
  {
    title: '1984',
    author: 'George Orwell',
    genre: 'Sci-Fi',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8575708-L.jpg',
    description:
      'A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism. Winston Smith, a low-ranking member of the ruling Party, begins a forbidden love affair and starts to question the regime.',
    publishedYear: BigInt(1949),
    downloadUrl: 'https://www.gutenberg.org/ebooks/61',
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8228691-L.jpg',
    description:
      'The story of racial injustice and the loss of innocence in the American South, told through the eyes of young Scout Finch, whose father Atticus defends a Black man falsely accused of a crime.',
    publishedYear: BigInt(1960),
    downloadUrl: 'https://www.gutenberg.org/ebooks/2701',
  },
  {
    title: 'The Hound of the Baskervilles',
    author: 'Arthur Conan Doyle',
    genre: 'Mystery',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8231432-L.jpg',
    description:
      'Sherlock Holmes and Dr. Watson investigate the legend of a supernatural hound that has plagued the Baskerville family for generations on the desolate Dartmoor moors.',
    publishedYear: BigInt(1902),
    downloadUrl: 'https://www.gutenberg.org/ebooks/2852',
  },
  {
    title: 'Brave New World',
    author: 'Aldous Huxley',
    genre: 'Sci-Fi',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8406786-L.jpg',
    description:
      'A dystopian novel set in a futuristic World State, where citizens are environmentally engineered into an intelligence-based social hierarchy. The story follows Bernard Marx and his journey of self-discovery.',
    publishedYear: BigInt(1932),
    downloadUrl: 'https://www.gutenberg.org/ebooks/920',
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    genre: 'Non-Fiction',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/10521270-L.jpg',
    description:
      'A sweeping narrative of humanity\'s creation and evolution that explores how biology and history have defined us and enhanced our understanding of what it means to be human.',
    publishedYear: BigInt(2011),
    downloadUrl: 'https://archive.org/details/sapiens-a-brief-history-of-humankind',
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8231432-L.jpg',
    description:
      'A philosophical novel about a young Andalusian shepherd named Santiago who yearns to travel in search of a worldly treasure. His journey teaches him that the treasure he seeks is closer than he ever imagined.',
    publishedYear: BigInt(1988),
    downloadUrl: 'https://archive.org/details/the-alchemist-paulo-coelho',
  },
  {
    title: 'And Then There Were None',
    author: 'Agatha Christie',
    genre: 'Mystery',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8739161-L.jpg',
    description:
      'Ten strangers are lured to an isolated island mansion off the Devon coast by a mysterious host. One by one they are murdered, and the survivors must figure out who among them is the killer.',
    publishedYear: BigInt(1939),
    downloadUrl: 'https://archive.org/details/and-then-there-were-none',
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Non-Fiction',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/10521270-L.jpg',
    description:
      'Nobel laureate Daniel Kahneman takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think — System 1 (fast, intuitive) and System 2 (slow, deliberate).',
    publishedYear: BigInt(2011),
    downloadUrl: 'https://archive.org/details/thinking-fast-and-slow',
  },
  {
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    genre: 'Romance',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8432472-L.jpg',
    description:
      'The story of orphaned Jane Eyre, who grows up to become a governess at Thornfield Hall, where she falls in love with the brooding Mr. Rochester, only to discover his dark secret.',
    publishedYear: BigInt(1847),
    downloadUrl: 'https://www.gutenberg.org/ebooks/1260',
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Sci-Fi',
    coverImageUrl: 'https://covers.openlibrary.org/b/id/8575708-L.jpg',
    description:
      'Set in the distant future amidst a feudal interstellar society, Dune tells the story of young Paul Atreides, whose family accepts stewardship of the desert planet Arrakis, the only source of the most valuable substance in the universe.',
    publishedYear: BigInt(1965),
    downloadUrl: 'https://archive.org/details/dune-frank-herbert',
  },
];
