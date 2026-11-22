import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, tap, throwError } from 'rxjs';
import { env } from '../../environment';

export interface LoginCredentials {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly authApiUrl = `${env.baseApiUrl.replace(/\/+$/, '')}/api/auth`;
  private loggedIn = false;

  constructor(private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return this.loggedIn;
  }

  login(credentials: LoginCredentials): Observable<void> {
    return this.http
      .post<void>(
        `${env.baseApiUrl.replace(/\/+$/, '')}/api/login`,
        credentials,
        { withCredentials: true }, // send cookie
      )
      .pipe(tap(() => (this.loggedIn = true)));
  }

  checkAuthStatus(): Observable<boolean> {
    return this.http
      .get<void>(`${this.authApiUrl}/login`, { withCredentials: true })
      .pipe(
        map(() => {
          this.loggedIn = true;
          return true;
        }),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) {
            this.loggedIn = false;
            return of(false);
          }

          return throwError(() => error);
        }),
      );
  }

  logout(): Observable<void> {
    return this.http
      .post<void>(`${this.authApiUrl}/logout`, null, {
        withCredentials: true,
      })
      .pipe(tap(() => (this.loggedIn = false)));
  }
}
