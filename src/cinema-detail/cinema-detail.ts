import { Component, computed, inject, input } from "@angular/core";
import { Location } from "@angular/common";
import { LucideArrowLeft, LucideBookmark, LucideBookmarkCheck, LucidePlay } from "@lucide/angular";
import { BookmarkService } from "../services/BookmarkService";
import { CinemaService } from "../services/CinemaService";

@Component({
  imports: [LucideArrowLeft, LucideBookmark, LucideBookmarkCheck, LucidePlay],
  templateUrl: './cinema-detail.html',
  styleUrl: './cinema-detail.css'
})
export class CinemaDetailsComponent {

  private cinemaService = inject(CinemaService);
  private bookmarkService = inject(BookmarkService);
  private location = inject(Location);

  id = input<number>();

  cinema = computed(() => this.cinemaService.getCinemaById(Number(this.id())));

  goBack() {
    this.location.back();
  }

  toggleBookmark(cinemaId: number) {
    this.bookmarkService.toggle(cinemaId);
  }
}
