import { CommonModule } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../features/auth/auth.service';
import { MyplatformService } from '../../core/services/myplatformBrowser/myplatform.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  public isLoggedIn(): boolean { try { return !!localStorage.getItem('userToken'); } catch { return false; } }
  initialized = signal(false);
  private tokenPresent = signal(false);
  private userPresent  = signal(false);
  isLogin = computed(() => this.tokenPresent());

  cartCount = 0;

  constructor(
    private auth: AuthService,
    private router: Router,
    private platform: MyplatformService
  ) {
    
    if (this.platform && this.platform.checkPlatformBrowser()) {
      const token = localStorage.getItem('userToken');
      this.tokenPresent.set(!!token);
    } else {
      this.tokenPresent.set(false);
    }
    this.userPresent.set(!!this.auth.userData.getValue());
    this.initialized.set(true);

    
    this.auth.userData.subscribe(v => {
      this.userPresent.set(!!v);
      if (this.platform && this.platform.checkPlatformBrowser()) {
        const token = localStorage.getItem('userToken');
        this.tokenPresent.set(!!token);
      }
    });
  }

  goToLogin(): void {
    
    const paths = ['auth/login','login'];
    let target = '/auth/login';
    for (const p of paths) {
      const hit = this.router.config?.some(r => r.path === p);
      if (hit) { target = '/' + p; break; }
    }
    this.router.navigate([target], { replaceUrl: true });
  }

  logout(): void {
    if (this.platform && this.platform.checkPlatformBrowser()) {
      const token = localStorage.getItem('userToken');
      if (token) localStorage.removeItem('userToken');
    }
    this.auth.userData.next(null);
    this.userPresent.set(false);
    this.tokenPresent.set(false);
    this.goToLogin();
  }
}
