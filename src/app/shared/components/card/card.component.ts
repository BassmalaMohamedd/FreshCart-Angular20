import { Component, inject, Input, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../../../core/interfaces/product';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent implements OnInit, OnChanges {
  @Input() oneProduct!: Product;
  isInWishlist = false;

  private cartService = inject(CartService);
  private toastrService = inject(ToastrService);
  public wishlist = inject(WishlistService);

  ngOnInit(): void {
    const id = (this.oneProduct as any)?._id || (this.oneProduct as any)?.id;
    this.isInWishlist = this.wishlist.isInLocal(id);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['oneProduct'] && changes['oneProduct'].currentValue) {
      const id = (this.oneProduct as any)?._id || (this.oneProduct as any)?.id;
      this.isInWishlist = this.wishlist.isInLocal(id);
    }
  }

  addToCart(id: string) {
    if (!id) return;
    this.cartService.addToCart(id).subscribe({
      next: _ => this.toastrService.success('Added to cart', 'Cart Operations !'),
      error: err => {
        const msg = err?.error?.message || err?.message || 'Cart error';
        this.toastrService.error(msg, 'Cart');
      }
    });
  }

  toggleWishlist(product: any, $event: Event) {
  $event?.preventDefault?.(); 
  $event?.stopPropagation?.();

  const id = product?._id || product?.id;
  if (!id) return;

  
  this.isInWishlist = this.wishlist.toggleLocal(id);

  
  if (this.isInWishlist) {
    this.toastrService.success('Added to Wishlist', 'Wishlist Operations !');
  } else {
    this.toastrService.success('Wishlist removed', 'Wishlist Operations !');
  }

  
  const op$ = this.isInWishlist
    ? this.wishlist.addToWishlist?.(id)
    : this.wishlist.removeWishlist?.(id);

  op$?.subscribe?.({ next: () => {}, error: () => {} });
}

}
