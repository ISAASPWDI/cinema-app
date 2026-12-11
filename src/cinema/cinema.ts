import { Component, computed, inject, signal } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { LucideBookmark, LucideBookmarkCheck, LucideSearch } from "@lucide/angular";
import { BookmarkService } from "../services/BookmarkService";
import { CinemaService } from "../services/CinemaService";

@Component({
  selector: 'app-cinema',
  imports: [LucideSearch, LucideBookmark, LucideBookmarkCheck, RouterLink],
  templateUrl: './cinema.html',
  styleUrl: './cinema.css'
})
export class CinemaComponent {

  private router = inject(Router);
  private cinemaService = inject(CinemaService);
  private bookmarkService = inject(BookmarkService);

  queryFormatted = this.capitalizeFirst(this.router.url.split("/")[1]);

  search = signal('');

  movies = computed(() =>
    this.cinemaService.searchMovies(this.cinemaService.allMoviesByType(this.queryFormatted), this.search())
  );

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  capitalizeFirst(str: string) {
    if (!str) return '';
    return str.slice(0, 1).toUpperCase() + str.slice(1);
  }

  toggleBookmark(cinemaId: number) {
    this.bookmarkService.toggle(cinemaId);
  }
}
