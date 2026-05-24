import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { TokenService } from './token.service';
import { LoginModel, RegisterModel, AuthResponseModel } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly router = inject(Router);

  private readonly apiUrl = `${environment.apiUrl}/auth`;
  
  // Stores the active user session details
  private readonly currentUserSubject = new BehaviorSubject<AuthResponseModel | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.restoreSession();
  }

  // Restore session from localStorage if valid
  private restoreSession(): void {
    const token = this.tokenService.getToken();
    const user = this.tokenService.getUser();
    
    if (token && user && !this.tokenService.isTokenExpired()) {
      this.currentUserSubject.next({
        isSuccess: true,
        message: 'Session restored',
        token,
        username: user.username,
        fullName: user.fullName,
        role: user.role
      });
    } else {
      this.tokenService.clear();
    }
  }

  // Login handler
  login(loginData: LoginModel): Observable<AuthResponseModel> {
    return this.http.post<AuthResponseModel>(`${this.apiUrl}/login`, loginData).pipe(
      tap((res) => {
        if (res.isSuccess && res.token) {
          this.tokenService.saveToken(res.token);
          
          const userDetails = {
            username: res.username,
            fullName: res.fullName,
            role: res.role
          };
          this.tokenService.saveUser(userDetails);
          
          this.currentUserSubject.next(res);
        }
      })
    );
  }

  // Register handler
  register(registerData: RegisterModel): Observable<AuthResponseModel> {
    return this.http.post<AuthResponseModel>(`${this.apiUrl}/register`, registerData);
  }

  // Logout handler
  logout(): void {
    this.tokenService.clear();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  // Check login state
  isAuthenticated(): boolean {
    const token = this.tokenService.getToken();
    const expired = this.tokenService.isTokenExpired();
    return !!token && !expired;
  }

  // Check user role
  getUserRole(): string | null {
    const user = this.currentUserSubject.value;
    if (user?.role) return user.role;
    
    return this.tokenService.getRoleFromToken();
  }

  // Check user full name
  getUserFullName(): string {
    const user = this.currentUserSubject.value;
    if (user?.fullName) return user.fullName;
    
    const cachedUser = this.tokenService.getUser();
    return cachedUser?.fullName || 'User';
  }

  // Check if current user is Admin
  isAdmin(): boolean {
    const role = this.getUserRole();
    return role?.toLowerCase() === 'admin';
  }
}
