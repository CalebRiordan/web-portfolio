import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, tap, throwError } from 'rxjs';
import { env } from '../../environment';
import { Router } from '@angular/router';

export interface LoginCredentials {
  username: string;
  password: string;
}
interface AuthResponse {
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly authApiUrl = `${env.baseApiUrl.replace(/\/+$/, '')}/api/Auth`;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  get isLoggedIn(): boolean {
    return Boolean(localStorage.getItem('jwt'));
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.authApiUrl}/login`, credentials)
      .pipe(
        tap((res) => {
          if (!res || !res.token)
            console.error('Unexpected response object format: ', res);
          localStorage.setItem('jwt', res.token);
        }),
      );
  }

  checkAuthStatus(): Observable<boolean> {
    console.trace();
    return this.http.get<void>(`${this.authApiUrl}/me`).pipe(
      map(() => true),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) return of(false);
        return throwError(() => error);
      }),
    );
  }

  logout() {
    localStorage.removeItem('jwt');
    this.router.navigate(['/admin/login']);
  }
}
