import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private httpClient = inject(HttpClient);

  checkoutSession(cartId: string | null, addressValue: object): Observable<any> {
    const origin = (typeof window !== 'undefined' && window.location?.origin) ? window.location.origin : environment.ecommUrl;
    // Use origin only; provider may append its own path or query. We'll handle final routing client-side.
    const returnUrl = origin;
    return this.httpClient.post(
      `${environment.baseUrl}orders/checkout-session/${cartId}?url=${encodeURIComponent(returnUrl)}`,
      { shippingAddress: addressValue }
    );
  }
}
