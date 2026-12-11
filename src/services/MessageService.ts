import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  message = signal('')

  private timer?: ReturnType<typeof setTimeout>;

  showMessage(message: string, duration = 3000) {
    clearTimeout(this.timer);
    this.message.set(message);
    this.timer = setTimeout(() => this.message.set(''), duration);
  }
}
