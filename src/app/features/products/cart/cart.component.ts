import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  private cartService: CartService = inject(CartService);
  private toastrService: ToastrService = inject(ToastrService);
  private router: Router = inject(Router);

  allCartProducts = signal<any[]>([]);

  totalPrice = signal<any[]>([]);
  cartId = signal<any[]>([]);

  ngOnInit(): void {
    this.getAllCart();
  }

  removeProduct(productId: string) {
    this.cartService.removeItem(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toastrService.success('Cart Item Deleted Successfully', 'Cart Operations !');
        this.getAllCart();
      },
      error: (err) => {
        console.log(err);
        this.toastrService.error("There are Error!!!",'Cart Operations !')
      },
    });
  }

  getAllCart() {
    this.cartService.getAllCart().subscribe({
      next: (res) => {
        this.allCartProducts.set(res.data.products);
        this.totalPrice.set(res.data.totalCartPrice);
        this.cartId.set(res.cartId);
        console.log(res);
      },
      error: (err) => {
        console.log(err);
        this.toastrService.error("There are Error!!!",'Cart Operations !')
      },
    });
  }


  updateCount(productId: string, pCount: number) {
    if (pCount <= 0) {
      this.removeProduct(productId);
    } else {
      this.cartService.updateCart(productId, pCount).subscribe({
        next: (res) => {
          console.log(res);
          this.toastrService.success('Cart Item Updated Successfully', 'Cart Operations !');
          this.getAllCart();
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  clearItem(){
   let userRes=confirm("Are You Sure")
   if(userRes){
    this.cartService.clearAllCart().subscribe({
      next:(res)=>{
        console.log(res)
        this.toastrService.success("Cart Cleared Successfully","Cart Operations !");
        this.getAllCart();

       
      },
      error:(err)=>{
        console.log(err)
        this.toastrService.error("There are Error!!!",'Cart Operations !')
      }
    })

   }
  }

  requestOrder(){

   this.router.navigate(['/order',this.cartId()])

  }

}
