import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { count } from 'console';

@Injectable({ providedIn: 'root' })
export class CartService {
  private httpClient = inject(HttpClient);

  addToCart(productId: string): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}cart`, { productId });
  }

  getAllCart(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}cart`);
  }

  removeItem(productId: string|null): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}cart/${productId}`);
  }

  clearAllCart(): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}cart`);
  }

  
  updateCart(productId: string, pCount: number): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}cart/${productId}`,
      {
        "count":pCount,
      }
    );
  }

  
}
