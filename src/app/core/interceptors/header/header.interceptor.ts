import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MyplatformService } from '../../services/myplatformBrowser/myplatform.service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  let myplatformService: MyplatformService = inject(MyplatformService);
  if (myplatformService.checkPlatformBrowser()) {
    if (localStorage.getItem('userToken')) {
      let kanaba: any = { token: localStorage.getItem('userToken') };
      req = req.clone({
        setHeaders: kanaba,
      });
      
    }
  }

  return next(req);
};
