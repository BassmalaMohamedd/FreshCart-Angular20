import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist/wishlist.service';
import { ProductService } from '../../core/services/product/product.service';
import { CartService } from '../../core/services/cart/cart.service';   
import { ToastrService } from 'ngx-toastr';                           

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent {
  private wishlistService = inject(WishlistService);
  private productService = inject(ProductService);
  private cart = inject(CartService);                  
  private toast = inject(ToastrService);               

  ids = signal<string[]>([]);
  items = signal<any[]>([]);

  ngOnInit(): void {
    this.refresh();
  }

  private refresh(): void {
    const currentIds = this.wishlistService.list();
    this.ids.set(currentIds);

    if (!currentIds.length) { this.items.set([]); return; }

    Promise.all(currentIds.map(id => this.productService.getSpecProduct(id).toPromise()))
      .then(res => this.items.set(res.map((r: any) => (r?.data ?? r))))
      .catch(() => this.items.set([]));
  }

  addToCart(id?: string | null) {                       
    if (!id) return;
    this.cart.addToCart(id).subscribe({
      next: _ => this.toast.success('Added to cart', 'Cart Operations !'),
      error: err => this.toast.error(err?.error?.message || err?.message || 'Cart error', 'Cart')
    });
  }

  removeFromWishlist(id?: string | null) {              
    if (!id) return;
    this.wishlistService.toggleLocal(id);               
    
    this.wishlistService.removeWishlist?.(id)?.subscribe?.({ next: () => {}, error: () => {} });
    this.refresh();
  }
}
