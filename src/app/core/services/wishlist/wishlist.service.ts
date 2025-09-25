import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private httpclient: HttpClient = inject(HttpClient);

  
  addToWishlist(pId: string): Observable<any> {
    return this.httpclient.post(`${environment.baseUrl}wishlist`, { productId: pId });
  }
  removeWishlist(pId: string): Observable<any> {
    return this.httpclient.delete(`${environment.baseUrl}wishlist/${pId}`);
  }
  getAllWishlist(): Observable<any> {
    return this.httpclient.get(`${environment.baseUrl}wishlist`);
  }

  
  private WL_KEY = 'wishlist_ids';
  private readLS(): string[] {
    try { const raw = localStorage.getItem(this.WL_KEY); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  }
  private writeLS(ids: string[]) { localStorage.setItem(this.WL_KEY, JSON.stringify(ids)); }
  list(): string[] { return this.readLS(); }
  isInLocal(id?: string | null): boolean {
    if (!id) return false;
    return new Set(this.readLS()).has(id);
  }
  toggleLocal(id: string): boolean {
    const set = new Set(this.readLS()); let active = false;
    if (set.has(id)) { set.delete(id); active = false; } else { set.add(id); active = true; }
    this.writeLS(Array.from(set)); return active;
  }
}
