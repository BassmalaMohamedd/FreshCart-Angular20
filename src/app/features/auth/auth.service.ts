import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment.development';
import { MyplatformService } from '../../core/services/myplatformBrowser/myplatform.service';

export interface LoginBody { email: string; password: string; }
export interface RegisterBody { name?: string; email: string; password: string; rePassword?: string; phone?: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private platform = inject(MyplatformService);

  private base = (environment as any).baseUrl || 'https://ecommerce.routemisr.com/api/v1/';
  private api(url: string){ return this.base.endsWith('/') ? this.base + url : this.base + '/' + url; }

  
  userData = new BehaviorSubject<any>(null);

  
  loginAPI(body: LoginBody): Observable<any> {
    return this.http.post(this.api('auth/signin'), body);
  }
  registerAPI(body: RegisterBody): Observable<any> {
    return this.http.post(this.api('auth/signup'), body);
  }

  setUserData(): void {
    if (this.platform?.checkPlatformBrowser && this.platform.checkPlatformBrowser()) {
      const token = localStorage.getItem('userToken');
      if (token) {
        try { this.userData.next(jwtDecode(token)); }
        catch { this.userData.next(null); }
      } else {
        this.userData.next(null);
      }
    } else {
      this.userData.next(null);
    }
  }

  isAuthenticated(): boolean {
    if (this.platform?.checkPlatformBrowser && this.platform.checkPlatformBrowser()) {
      return !!localStorage.getItem('userToken');
    }
    return false;
  }

  
  forgotPassword(email: string): Observable<any> {
    
    return this.http.post(this.api('auth/forgotPasswords'), { email });
  }

  verifyResetCode(_email: string, code: string): Observable<any> {
    
    return this.http.post(this.api('auth/verifyResetCode'), { resetCode: code });
  }

  resetPassword(payload: { email: string; password: string; token?: string; }): Observable<any> {
    
    const body: any = { email: payload.email, newPassword: payload.password };
    if (payload.token) body.token = payload.token;
    return this.http.put(this.api('auth/resetPassword'), body);
  }
  constructor (private httpClient:HttpClient){
    if(this.platform.checkPlatformBrowser()){
      if(localStorage.getItem('userToken')){
        this.setUserData();
      }
    }
  }
}
