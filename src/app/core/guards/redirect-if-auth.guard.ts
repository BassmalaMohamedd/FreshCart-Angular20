import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { MyplatformService } from '../services/myplatformBrowser/myplatform.service';

export const redirectIfAuthGuard: CanActivateFn = () => {
  const platform = inject(MyplatformService);
  const router = inject(Router);
  if (platform && platform.checkPlatformBrowser()) {
    const token = localStorage.getItem('userToken');
    if (token) { router.navigate(['/home']); return false; }
  }
  return true;
};
