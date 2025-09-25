
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  isLoading = signal<boolean>(false);
  private _timer: any = null;

  show() {
    if (this._timer) clearTimeout(this._timer);
    this.isLoading.set(true);
  }

  hide() {
    
    this._timer = setTimeout(() => {
      this.isLoading.set(false);
      this._timer = null;
    }, 400);
  }
}
