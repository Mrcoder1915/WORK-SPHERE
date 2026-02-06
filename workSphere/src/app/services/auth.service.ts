import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private accessToken: string | null = null; // in-memory only
  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();
  constructor(private http: HttpClient, private router: Router) {}

  // Save token
  setAccessToken(token: string) {
    this.accessToken = token;
  }

  // Get token
  getAccessToken(): string | null {
    return this.accessToken;
  }

  // Check login
  isLoggedIn(): boolean {
    return !!this.accessToken;
  }

  // Login
  login(email: string, password: string) {
    return this.http.post<{ accessToken: string }>(
      'http://localhost:3000/api/Login',
      { email, password },
      { withCredentials: true } // sends/receives HttpOnly cookie
    ).pipe(
      tap(res => this.setAccessToken(res.accessToken))
    );
  }

  // Refresh access token
  refreshToken(): Observable<{ accessToken: string }> {
    return this.http.post<{ accessToken: string }>(
      'http://localhost:3000/api/refresh',
      {},
      { withCredentials: true } // uses HttpOnly cookie
    ).pipe(
      tap(res => this.setAccessToken(res.accessToken))
    );
  }

  // Logout
  logout() {
    this.accessToken = null;
    // optional: tell backend to clear refresh token cookie
    this.http.post('http://localhost:3000/api/logout', {}, { withCredentials: true }).subscribe({
      next: () => {
        this.userSubject.next(null);
        this.router.navigate(["/login"])
      },
      error: (err) => console.log(err)
      
    });;
  }

    loadUserOnce() {
    if (this.userSubject.value !== null) return; // already loaded

    this.http.get('http://localhost:3000/api/authMe', {
      headers: { Authorization: `Bearer ${this.accessToken}` },
      withCredentials: true
    }).subscribe({
      next: user => this.userSubject.next(user),
      error: () => this.userSubject.next(null)
    });
  }

  // Initialize auth on app start
  initializeAuth(): Observable<void> {
    return new Observable(observer => {
      this.refreshToken().subscribe({
        next: () => {
          observer.next();
          observer.complete();
        },
        error: () => {
          this.accessToken = null;
          observer.next();
          observer.complete();
        }
      });
    });
  }
}
