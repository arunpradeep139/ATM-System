import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser: string | null = null;

  login(name: string) {
    this.currentUser = name;
  }

  logout() {
    this.currentUser = null;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}
