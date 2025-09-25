
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MyplatformService } from '../services/myplatformBrowser/myplatform.service';

export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  const myplatform = inject(MyplatformService);
  if (myplatform.checkPlatformBrowser()) {
    if (localStorage.getItem('userToken')) {
      
      router.navigate(['/home']);
      return false;
    }
  }
  return true;
};
