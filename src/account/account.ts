import { Component, computed, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideBookmark, LucidePencil } from "@lucide/angular";
import { AccountService } from "../services/AccountService";
import { CinemaService } from "../services/CinemaService";
import { favouriteStats } from "../services/favourite-stats";
import { MessageService } from "../services/MessageService";

@Component({
  selector: 'app-account',
  imports: [RouterLink, LucideBookmark, LucidePencil],
  templateUrl: './account.html'
})
export class AccountComponent {
  private accountService = inject(AccountService);
  private cinemaService = inject(CinemaService);
  private messageService = inject(MessageService);

  profile = this.accountService.profile;
  stats = computed(() => favouriteStats(this.cinemaService.favourites()));
  initials = computed(() =>
    this.profile().name.split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase()).join('')
  );
  editing = signal(false);

  saveName(name: string) {
    if (!this.accountService.updateName(name)) return;
    this.editing.set(false);
    this.messageService.showMessage('Profile updated');
  }
}
