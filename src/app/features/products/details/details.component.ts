import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

import { ProductService } from '../../../core/services/product/product.service';
import { Product } from '../../../core/interfaces/product';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterModule, CarouselModule],
  templateUrl: './details.component.html'
})
export class DetailsComponent {
  private route = inject(ActivatedRoute);
  private api = inject(ProductService);
  private cart = inject(CartService);
  public wishlist = inject(WishlistService);
  private toast = inject(ToastrService);

  product = signal<Product | null>(null);

  sliderOptions: OwlOptions = {
    loop: true, dots: true, nav: false, items: 1
  };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.api.getSpecProduct(id).subscribe((res: any) => this.product.set((res?.data ?? res) as Product));
      }
    });
  }

  images(p: Product | null): string[] {
    if (!p) return [];
    const arr: any[] = (p as any)?.images;
    return (arr && arr.length) ? arr : [ (p as any)?.imageCover ];
  }

  addCurrentToCart() {
    const p = this.product();
    const id = (p as any)?._id || (p as any)?.id;
    if (!id) return;
    this.cart.addToCart(id).subscribe({
      next: _ => this.toast.success('Added to cart', 'Cart Operations !'),
      error: err => this.toast.error(err?.error?.message || err?.message || 'Cart error', 'Cart Operations !')
    });
  }

  toggleWishlistFromDetails() {
    const p = this.product();
    const id = (p as any)?._id || (p as any)?.id;
    if (!id) return;
    const active = this.wishlist.toggleLocal(id);
    this.toast.success(active ? 'Added to wishlist' : 'Removed from wishlist', 'Wishlist Operations !');
  }
}
