import { Injectable, signal } from "@angular/core";

export interface Profile {
  name: string;
  email: string;
  memberSince: number;
}

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  profile = signal<Profile>({ name: 'Guest User', email: 'guest@cinema.app', memberSince: 2026 });

  updateName(name: string): boolean {
    const trimmed = name.trim();
    if (!trimmed) return false;
    this.profile.update(profile => ({ ...profile, name: trimmed }));
    return true;
  }
}
