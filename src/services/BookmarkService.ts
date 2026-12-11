import { inject, Injectable } from "@angular/core";
import { CinemaService } from "./CinemaService";
import { MessageService } from "./MessageService";

@Injectable({
  providedIn: 'root'
})
export class BookmarkService {
  private cinemaService = inject(CinemaService);
  private messageService = inject(MessageService);

  toggle(cinemaId: number) {
    const movie = this.cinemaService.toggleBookmark(cinemaId);
    if (!movie) return;
    this.messageService.showMessage(
      movie.bookmarked ? `"${movie.title}" added to favourites` : `"${movie.title}" removed from favourites`
    );
  }
}
