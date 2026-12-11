import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideBookmark, LucideBookmarkX } from "@lucide/angular";
import { BookmarkService } from "../services/BookmarkService";
import { CinemaService } from "../services/CinemaService";

@Component({
  selector: 'app-cinema-favourites',
  imports: [RouterLink, LucideBookmark, LucideBookmarkX],
  templateUrl: './cinema-favourites.html',
  styleUrl: './cinema-favourites.css'
})
export class FavouritesComponent {
  private cinemaService = inject(CinemaService);
  private bookmarkService = inject(BookmarkService);

  favourites = this.cinemaService.favourites;

  remove(cinemaId: number) {
    this.bookmarkService.toggle(cinemaId);
  }
}
