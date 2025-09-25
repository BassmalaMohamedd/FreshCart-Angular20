import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs/operators';
import { Product } from '../../../core/interfaces/product';
import { CardComponent } from "../card/card.component";
import { ProductService } from '../../../core/services/product/product.service';


@Component({
  selector: 'app-products-shared',
  templateUrl: './products-shared.component.html',
  styleUrl: './products-shared.component.scss',
  imports: [CardComponent]
})
export class ProductsSharedComponent implements OnInit {
  @Input() products: Product[] = [];

  private productService: ProductService = inject(ProductService);
  private route: ActivatedRoute = inject(ActivatedRoute);

  
  allProducts = signal<Product[]>([]);
  
  displayProducts = signal<Product[]>([]);

  ngOnInit() {
    
    this.route.queryParamMap.pipe(
      map(q => q.get('category')),
      switchMap(categoryId => this.productService.getAllProducts().pipe(
        map((res: any) => {
          const list: Product[] = res?.data ?? res ?? [];
          this.allProducts.set(list);
          return categoryId ? list.filter(p => String(p?.category?._id) === String(categoryId)) : list;
        })
      ))
    ).subscribe({
      next: (list) => {
        const hasInput = Array.isArray(this.products) && this.products.length > 0;
        this.displayProducts.set(hasInput ? this.products : list);
      },
      error: (err) => {
        console.error('Error fetching Products', err);
        const hasInput = Array.isArray(this.products) && this.products.length > 0;
        this.displayProducts.set(hasInput ? this.products : []);
      }
    });
  }
}
