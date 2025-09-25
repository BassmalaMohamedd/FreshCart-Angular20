import { Component, inject, signal } from '@angular/core';
import { MainSliderComponent } from "./main-slider/main-slider.component";

import { ProductsSharedComponent } from "../../../shared/components/products-shared/products-shared.component";
import { ProductService } from '../../../core/services/product/product.service';
import { Category, Product } from '../../../core/interfaces/product';
import { CategorySliderComponent } from "./category-slider/category-slider/category-slider.component";
import { CategoryService } from '../../../core/services/category/category.service';

@Component({
  selector: 'app-home',
  imports: [MainSliderComponent, ProductsSharedComponent, CategorySliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  allProducts =signal<Product[]>([])
  allCategories =signal<Category[]>([])

  
  private productService:ProductService=inject(ProductService);
  private categoryService:CategoryService = inject(CategoryService) ;
  
  
ngOnInit(){
  this.productService.getAllProducts().subscribe({
    next:(res)=>{
      console.log(res);
      this.allProducts.set(res.data);
    },
    error:(err)=>{
      console.log('Error fetching Products',err);
    }
  }),
  
   this.categoryService.getAllCategories().subscribe({
    next: (res) => {
      console.log(res.data);
      this.allCategories.set(res.data);
    },
    error: (err) => {
      console.log(err);
    }
  });
}


}
