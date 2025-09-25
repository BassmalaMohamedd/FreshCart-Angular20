import { Component, inject, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CategoryService } from '../../../../../core/services/category/category.service';
import { Category } from '../../../../../core/interfaces/product';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-category-slider',
imports: [CarouselModule, RouterModule ],
templateUrl: './category-slider.component.html',
styleUrl: './category-slider.component.scss'
})
export class CategorySliderComponent  {
  private categoryService:CategoryService = inject(CategoryService) ;
  
  
  @Input() categories: Category[] = [];

  
  
  
  
  
  
  
  
  
  
  
  
  
  

  categoriesOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }
}
