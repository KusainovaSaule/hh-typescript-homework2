// Каталог фильмов

// Модели — опишите interface Movie с полями: id, title, year, rating, genre, 
// description, director. Поля description и director — опциональные
export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genre: Genre;
  description?: string;
  director?: string;
}

// Жанры — создайте массив жанров (comedy, drama, action, horror, sci-fi) 
// с помощью as const и выведите из него тип Genre
export const GENRES = ['comedy', 'drama', 'action', 'horror', 'sci-fi'] as const;
export type Genre = typeof GENRES[number];

// Фильтры — создайте union-тип SortBy для сортировки по year, rating, title
export type SortBy = 'year' | 'rating' | 'title';

// Карточка и превью — с помощью utility types создайте:
// MovieCard — только id, title, year, rating из Movie
// MovieFull — все поля Movie, но readonly
export type MovieCard = Pick<Movie, 'id' | 'title' | 'year' | 'rating'>;
export type MovieFull = Readonly<Movie>;

// Функции (3 штуки):
// filterByGenre(movies: Movie[], genre: Genre): Movie[]
export function filterByGenre(movies: Movie[], genre: Genre): Movie[] {
  return movies.filter(movie => movie.genre === genre);
}

// sortMovies(movies: Movie[], by: SortBy): Movie[]
export function sortMovies(movies: Movie[], by: SortBy): Movie[] {
  return [...movies].sort((a, b) => {
    if (by === 'title') {
      return a.title.localeCompare(b.title);
    }
    return b[by] - a[by];
  });
}

// toCard(movie: Movie): MovieCard
export function toCard(movie: Movie): MovieCard {
  const { id, title, year, rating } = movie;
  return { id, title, year, rating };
}

// Маппинг жанров на emoji — создайте объект, который 
// сопоставляет каждому жанру emoji. Используйте mapped type, 
// as const или satisfies — на выбор. Забытый жанр должен вызывать ошибку компиляции
// источник смайлов https://ruemoji.ru/?ysclid=mmwb7q91h2445622648
export const GENRE_EMOJI: Record<Genre, string> = {
  comedy: '😆',
  drama: '😭',
  action: '💥',
  horror: '🎃',
  'sci-fi': '✨'
} as const;

// GENRE_EMOJI.romance // ошибка компиляции