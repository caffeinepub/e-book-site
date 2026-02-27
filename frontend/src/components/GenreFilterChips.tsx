interface GenreFilterChipsProps {
  genres: string[];
  selected: string;
  onSelect: (genre: string) => void;
}

export default function GenreFilterChips({ genres, selected, onSelect }: GenreFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('')}
        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
          selected === ''
            ? 'bg-primary text-primary-foreground border-primary shadow-sm'
            : 'bg-card text-foreground/70 border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
            selected === genre
              ? 'bg-primary text-primary-foreground border-primary shadow-sm'
              : 'bg-card text-foreground/70 border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
