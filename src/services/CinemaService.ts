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
  | "Fantasy"
  | "Documentary";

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
  {
    id: 7,
    title: "The Godfather",
    director: "Francis Ford Coppola",
    year: 1972,
    type: "Movies",
    rating: 9.2,
    duration: 175,
    genre: "Crime",
    audience: 98,
    synopsis:
      "The aging patriarch of an organized crime dynasty hands control of his empire to his reluctant youngest son.",
    posterUrl: "/posters/godfather.jpg",
    bookmarked: false,
  },
  {
    id: 8,
    title: "Mad Max: Fury Road",
    director: "George Miller",
    year: 2015,
    type: "Movies",
    rating: 8.1,
    duration: 120,
    genre: "Action",
    audience: 86,
    synopsis:
      "In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrant and his army across the desert.",
    posterUrl: "/posters/mad-max.jpg",
    bookmarked: false,
  },
  {
    id: 9,
    title: "The Grand Budapest Hotel",
    director: "Wes Anderson",
    year: 2014,
    type: "Movies",
    rating: 8.1,
    duration: 99,
    genre: "Comedy",
    audience: 86,
    synopsis:
      "A legendary concierge and his lobby boy are swept into a caper involving a stolen painting and a family fortune.",
    posterUrl: "/posters/grand-budapest.jpg",
    bookmarked: false,
  },
  {
    id: 10,
    title: "Spider-Man: Into the Spider-Verse",
    director: "Bob Persichetti",
    year: 2018,
    type: "Movies",
    rating: 8.4,
    duration: 117,
    genre: "Animation",
    audience: 93,
    synopsis:
      "Teen Miles Morales becomes Spider-Man and meets heroes from other dimensions who share his powers.",
    posterUrl: "/posters/spider-verse.jpg",
    bookmarked: false,
  },
  {
    id: 11,
    title: "Stranger Things",
    director: "The Duffer Brothers",
    year: 2016,
    type: "Series",
    rating: 8.7,
    duration: 51,
    genre: "Fantasy",
    audience: 91,
    synopsis:
      "When a boy vanishes in a small town, his friends uncover secret experiments and a terrifying parallel world.",
    posterUrl: "/posters/stranger-things.jpg",
    bookmarked: false,
  },
  {
    id: 12,
    title: "The Office",
    director: "Greg Daniels",
    year: 2005,
    type: "Series",
    rating: 9.0,
    duration: 22,
    genre: "Comedy",
    audience: 88,
    synopsis:
      "A mockumentary about the everyday lives of the employees of a mid-sized paper company in Scranton.",
    posterUrl: "/posters/the-office.jpg",
    bookmarked: false,
  },
  {
    id: 13,
    title: "Arcane",
    director: "Christian Linke",
    year: 2021,
    type: "Series",
    rating: 9.0,
    duration: 40,
    genre: "Animation",
    audience: 96,
    synopsis:
      "Two sisters end up on opposite sides of a war between the rich city of Piltover and its oppressed undercity.",
    posterUrl: "/posters/arcane.jpg",
    bookmarked: false,
  },
  {
    id: 14,
    title: "Dark",
    director: "Baran bo Odar",
    year: 2017,
    type: "Series",
    rating: 8.7,
    duration: 53,
    genre: "Sci-Fi",
    audience: 89,
    synopsis:
      "The disappearance of two children exposes the secrets of four families across several generations in time.",
    posterUrl: "/posters/dark.jpg",
    bookmarked: false,
  },
  {
    id: 15,
    title: "Planet Earth II",
    director: "David Attenborough",
    year: 2016,
    type: "Tv",
    rating: 9.5,
    duration: 50,
    genre: "Documentary",
    audience: 95,
    synopsis:
      "An up-close look at the planet's most extraordinary wildlife across islands, mountains, jungles and cities.",
    posterUrl: "/posters/planet-earth-2.jpg",
    bookmarked: false,
  },
  {
    id: 16,
    title: "Cosmos: A Spacetime Odyssey",
    director: "Ann Druyan",
    year: 2014,
    type: "Tv",
    rating: 9.3,
    duration: 44,
    genre: "Documentary",
    audience: 92,
    synopsis:
      "A journey across space and time that explores how we discovered the laws of nature and our place in the universe.",
    posterUrl: "/posters/cosmos.jpg",
    bookmarked: false,
  },
  {
    id: 17,
    title: "Saturday Night Live",
    director: "Lorne Michaels",
    year: 1975,
    type: "Tv",
    rating: 7.9,
    duration: 90,
    genre: "Comedy",
    audience: 80,
    synopsis:
      "The long-running live sketch comedy show with a different celebrity host and musical guest every week.",
    posterUrl: "/posters/snl.jpg",
    bookmarked: false,
  },
  {
    id: 18,
    title: "MasterChef",
    director: "Franc Roddam",
    year: 2010,
    type: "Tv",
    rating: 7.4,
    duration: 60,
    genre: "Drama",
    audience: 78,
    synopsis:
      "Home cooks compete in cooking challenges judged by professional chefs for the title of MasterChef.",
    posterUrl: "/posters/masterchef.jpg",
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
