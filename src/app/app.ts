import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideBookmark, LucideCircleUser, LucideClapperboard, LucideFilm, LucidePanelsTopLeft, LucideTv } from '@lucide/angular';
import { MessageService } from '../services/MessageService';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideFilm, LucidePanelsTopLeft, LucideTv, LucideClapperboard, LucideBookmark, LucideCircleUser],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  captMessage = inject(MessageService);
}
