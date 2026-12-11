import { computed, Injectable, signal } from "@angular/core";

export type MediaType = "Movies" | "Series" | "Tv";

export type Genre =
  | "Sci-Fi"
  | "Action"
  | "Drama"
  | "Thriller"
  | "Comedy"
  | "Animation"
  | "Crime"
  | "Fantasy";

export interface Movie {
  id: number;
  title: string;
  director: string;
  year: number;
  type: MediaType;
  rating: number;      // 0 - 10
  duration: number;    // en minutos
  genre: Genre;
  audience: number;    // porcentaje 0 - 100
  synopsis: string;
  posterUrl: string;
  bookmarked: boolean;
}

export const movies_dummy: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    director: "Christopher Nolan",
    year: 2014,
    type: "Movies",
    rating: 8.7,
    duration: 169,
    genre: "Sci-Fi",
    audience: 87,
    synopsis:
      "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars. A journey through space, time and human emotion.",
    posterUrl: "/posters/interstellar.jpg",
    bookmarked: false,
  },
  {
    id: 2,
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    type: "Movies",
    rating: 8.8,
    duration: 148,
    genre: "Sci-Fi",
    audience: 91,
    synopsis:
      "A thief who steals secrets through dream-sharing technology is given the chance to plant an idea instead of stealing one.",
    posterUrl: "/posters/inception.jpg",
    bookmarked: true,
  },
  {
    id: 3,
    title: "The Dark Knight",
    director: "Christopher Nolan",
    year: 2008,
    type: "Movies",
    rating: 9.0,
    duration: 152,
    genre: "Action",
    audience: 94,
    synopsis:
      "Batman faces the Joker, a criminal mastermind who pushes Gotham into chaos and tests the limits of the hero's code.",
    posterUrl: "/posters/dark-knight.jpg",
    bookmarked: false,
  },
  {
    id: 4,
    title: "Parasite",
    director: "Bong Joon-ho",
    year: 2019,
    type: "Movies",
    rating: 8.5,
    duration: 132,
    genre: "Thriller",
    audience: 90,
    synopsis:
      "A poor family schemes its way into the lives of a wealthy household, with consequences nobody saw coming.",
    posterUrl: "/posters/parasite.jpg",
    bookmarked: false,
  },
  {
    id: 5,
    title: "Spirited Away",
    director: "Hayao Miyazaki",
    year: 2001,
    type: "Movies",
    rating: 8.6,
    duration: 125,
    genre: "Animation",
    audience: 96,
    synopsis:
      "A young girl wanders into a world of spirits and must work in a bathhouse to free her parents and find her way home.",
    posterUrl: "/posters/spirited-away.jpg",
    bookmarked: true,
  },
  {
    id: 6,
    title: "Breaking Bad",
    director: "Vince Gilligan",
    year: 2008,
    type: "Series",
    rating: 9.5,
    duration: 49,
    genre: "Crime",
    audience: 97,
    synopsis:
      "A high school chemistry teacher diagnosed with cancer turns to manufacturing drugs to secure his family's future.",
    posterUrl: "/posters/breaking-bad.jpg",
    bookmarked: false,
  },
];

function normalize(text: string): string {
  return text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ');
}

@Injectable({
  providedIn: 'root'
})
export class CinemaService {

  movies = signal<Movie[]>(movies_dummy);

  favourites = computed(() => this.movies().filter(movie => movie.bookmarked));

  toggleBookmark(cinemaId: number): Movie | undefined {
    this.movies.update(movies =>
      movies.map(movie => movie.id === cinemaId ? { ...movie, bookmarked: !movie.bookmarked } : movie)
    );
    return this.getCinemaById(cinemaId);
  }

  allMoviesByType(type: string): Movie[] {
    return this.movies().filter(movie => movie.type === type);
  }

  searchMovies(movies: Movie[], query: string): Movie[] {
    const term = normalize(query);
    if (!term) return movies;
    return movies.filter(movie =>
      [movie.title, movie.director, movie.genre].some(field => normalize(field).includes(term))
    );
  }

  getCinemaById(cinemaId: number): Movie | undefined {
    return this.movies().find(movie => movie.id === cinemaId);
  }
}
