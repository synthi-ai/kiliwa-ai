import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { User, AuthResponse, RegisterResponse } from '../models/user.model';
import { environment } from '../../../environments/environment';
import { MOCK_USERS } from '../mock/mock-users';

const MOCK_PASSWORD = 'password';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;
  readonly user = signal<User | null>(null);
  readonly loading = signal(true);
  readonly isAuthenticated = computed(() => !!this.user());

  constructor() {
    this.checkAndRefreshToken();
    setInterval(() => this.periodicValidation(), 5 * 60 * 1000);
  }

  private async checkAndRefreshToken(): Promise<void> {
    const token = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('user_data');

    if (token && storedUser) {
      if (environment.useMock) {
        try {
          this.user.set(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem('user_data');
        }
        this.loading.set(false);
        return;
      }

      try {
        const valid = await this.validateToken(token);
        if (valid) {
          this.user.set(JSON.parse(storedUser));
        } else {
          const refreshToken = localStorage.getItem('refresh_token');
          if (refreshToken) {
            await this.refreshTokenFlow(refreshToken);
          } else {
            this.clearTokens();
          }
        }
      } catch {
        this.clearTokens();
      }
    }
    this.loading.set(false);
  }

  private async periodicValidation(): Promise<void> {
    if (environment.useMock) return;
    const token = localStorage.getItem('auth_token');
    if (!token) return;

    const valid = await this.validateToken(token);
    if (!valid) {
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          await this.refreshTokenFlow(refreshToken);
        } catch {
          this.clearTokens();
          this.user.set(null);
        }
      }
    }
  }

  async login(email: string, password: string): Promise<void> {
    if (environment.useMock) {
      const mockUser = MOCK_USERS.find(u => u.email === email);
      if (!mockUser || password !== MOCK_PASSWORD) {
        throw new Error('Invalid email or password.');
      }
      const userData: User = { ...mockUser, name: `${mockUser.firstName} ${mockUser.lastName}` };
      this.user.set(userData);
      localStorage.setItem('auth_token', 'mock-token-' + Date.now());
      localStorage.setItem('refresh_token', 'mock-refresh-' + Date.now());
      localStorage.setItem('user_data', JSON.stringify(userData));
      return;
    }

    const backendUser = await firstValueFrom(
      this.http.get<any>(`${this.baseUrl}/api/User/by-email/${encodeURIComponent(email)}`),
    ).catch(() => {
      throw new Error('User not found with this email');
    });

    if (!backendUser?.phoneNumber) throw new Error('No phone number associated with this email');

    let loginData: AuthResponse;
    try {
      loginData = await firstValueFrom(
        this.http.post<AuthResponse>(`${this.baseUrl}/api/Auth/login`, {
          phoneNumber: backendUser.phoneNumber,
          password,
        }),
      );
    } catch (err: any) {
      if (err.status === 401) throw new Error('Invalid email or password.');
      if (err.status === 404) throw new Error('Account not found. Please sign up first.');
      throw new Error('Login failed. Please try again.');
    }

    const token = loginData.accessToken || loginData.token;
    if (!token) throw new Error('Invalid login response from server');

    localStorage.setItem('auth_token', token);
    if (loginData.refreshToken) localStorage.setItem('refresh_token', loginData.refreshToken);

    const userData: User = {
      id: backendUser.id,
      email: backendUser.email,
      firstName: backendUser.firstName,
      lastName: backendUser.lastName,
      phoneNumber: backendUser.phoneNumber,
      role: backendUser.role,
      name:
        backendUser.firstName && backendUser.lastName
          ? `${backendUser.firstName} ${backendUser.lastName}`
          : undefined,
    };
    this.user.set(userData);
    localStorage.setItem('user_data', JSON.stringify(userData));
  }

  async signup(
    email: string,
    password: string,
    phoneNumber: string,
    firstName?: string,
    lastName?: string,
  ): Promise<RegisterResponse> {
    if (environment.useMock) {
      const userData: User = {
        id: 'mock-' + Date.now(),
        email,
        firstName,
        lastName,
        phoneNumber,
        role: 'Customer',
        name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
      };
      this.user.set(userData);
      localStorage.setItem('auth_token', 'mock-token-' + Date.now());
      localStorage.setItem('refresh_token', 'mock-refresh-' + Date.now());
      localStorage.setItem('user_data', JSON.stringify(userData));
      return {
        message: 'Account created',
        userId: userData.id,
        phoneNumber,
        requiresOtpVerification: false,
        token: 'mock-token-' + Date.now(),
        user: { id: userData.id, email, firstName, lastName, phoneNumber, role: 'Customer' },
      };
    }

    let data: RegisterResponse;
    try {
      data = await firstValueFrom(
        this.http.post<RegisterResponse>(`${this.baseUrl}/api/Auth/register`, {
          email,
          password,
          phoneNumber,
          firstName,
          lastName,
          role: 'Customer',
        }),
      );
    } catch (err: any) {
      if (err.status === 409) throw new Error('This email or phone number is already registered.');
      if (err.status === 400) throw new Error('Invalid registration data.');
      throw new Error('Registration failed. Please try again.');
    }

    if (data.token && data.user) {
      localStorage.setItem('auth_token', data.token);
      if (data.refreshToken) localStorage.setItem('refresh_token', data.refreshToken);
      const userData: User = {
        id: data.user.id,
        email: data.user.email,
        firstName: data.user.firstName,
        lastName: data.user.lastName,
        phoneNumber: data.user.phoneNumber,
        role: data.user.role,
        name:
          data.user.firstName && data.user.lastName
            ? `${data.user.firstName} ${data.user.lastName}`
            : undefined,
      };
      this.user.set(userData);
      localStorage.setItem('user_data', JSON.stringify(userData));
    }

    return data;
  }

  async logout(): Promise<{ success: boolean; backendSuccess: boolean }> {
    const refreshToken = localStorage.getItem('refresh_token');
    let backendSuccess = false;

    if (!environment.useMock && refreshToken) {
      try {
        await firstValueFrom(
          this.http.post(`${this.baseUrl}/api/Auth/logout`, { refreshToken }),
        );
        backendSuccess = true;
      } catch {
        // Network error — still clear local state
      }
    } else {
      backendSuccess = true;
    }

    this.clearTokens();
    this.user.set(null);
    return { success: true, backendSuccess };
  }

  async loginWithOAuth(provider: string): Promise<void> {
    if (environment.useMock) {
      this.devLogin();
      return;
    }

    const redirectUri = `${window.location.origin}/auth/callback`;
    const data = await firstValueFrom(
      this.http.get<{ authorizationUrl: string }>(
        `${this.baseUrl}/api/OAuth/authorize/${provider}?redirectUri=${encodeURIComponent(redirectUri)}`,
      ),
    );
    localStorage.setItem('oauth_provider', provider);
    window.location.href = data.authorizationUrl;
  }

  async handleOAuthCallback(
    provider: string,
    code: string,
    state?: string,
  ): Promise<AuthResponse> {
    const data = await firstValueFrom(
      this.http.post<AuthResponse>(`${this.baseUrl}/api/OAuth/callback`, {
        provider,
        code,
        state: state || null,
      }),
    );

    if (data.accessToken && !data.token) data.token = data.accessToken;

    if (data.userId && !data.user) {
      try {
        data.user = await firstValueFrom(
          this.http.get<AuthResponse['user']>(`${this.baseUrl}/api/User/${data.userId}`),
        );
      } catch {
        // User fetch failed — proceed without full user data
      }
    }

    return data;
  }

  async sendOtp(
    userId: string,
    phoneNumber: string,
  ): Promise<{ success: boolean; message?: string }> {
    if (environment.useMock) return { success: true, message: 'OTP sent (mock)' };

    try {
      const data = await firstValueFrom(
        this.http.post<{ message?: string }>(`${this.baseUrl}/api/Otp/send/${userId}`, {
          phoneNumber,
          channel: 'sms',
        }),
      );
      return { success: true, message: data.message };
    } catch {
      return { success: false, message: 'Failed to send OTP.' };
    }
  }

  async verifyOtp(
    userId: string,
    phoneNumber: string,
    code: string,
  ): Promise<{ success: boolean; message?: string }> {
    if (environment.useMock) return { success: true, message: 'Verified (mock)' };

    try {
      const data = await firstValueFrom(
        this.http.post<{ message?: string }>(`${this.baseUrl}/api/Otp/verify/${userId}`, {
          phoneNumber,
          code,
        }),
      );
      return { success: true, message: data.message };
    } catch {
      return { success: false, message: 'Failed to verify OTP.' };
    }
  }

  setUser(userData: User): void {
    this.user.set(userData);
    localStorage.setItem('user_data', JSON.stringify(userData));
  }

  devLogin(userData?: Partial<User>): void {
    const defaultUser: User = {
      id: 'dev-user-123',
      email: 'zolazola1717@gmail.com',
      firstName: 'Zola',
      lastName: 'Zola',
      phoneNumber: '+33612345678',
      role: 'Customer',
      name: 'Zola Zola',
    };
    const finalUser = { ...defaultUser, ...userData };
    this.user.set(finalUser);
    localStorage.setItem('user_data', JSON.stringify(finalUser));
    localStorage.setItem('auth_token', 'dev-token-' + Date.now());
    localStorage.setItem('refresh_token', 'dev-refresh-' + Date.now());
  }

  private async validateToken(token: string): Promise<boolean> {
    try {
      await firstValueFrom(
        this.http.post(`${this.baseUrl}/api/Auth/validate-token`, { token }),
      );
      return true;
    } catch {
      return false;
    }
  }

  private async refreshTokenFlow(refreshToken: string): Promise<void> {
    const data = await firstValueFrom(
      this.http.post<AuthResponse>(`${this.baseUrl}/api/Auth/refresh-token`, { refreshToken }),
    );
    const token = data.accessToken || data.token;
    if (token) localStorage.setItem('auth_token', token);
    if (data.refreshToken) localStorage.setItem('refresh_token', data.refreshToken);
  }

  clearTokens(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_data');
  }
}
