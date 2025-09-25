import { Component,inject, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';

import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, RouterModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent {
  private categoryService:CategoryService=inject(CategoryService);
  
  dataList:WritableSignal<any[]>=signal ([]);

  ngOnInit(){
    this.getAllCategories();
  }
  getAllCategories(){
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.dataList.set(res?.data ?? [])
      },
      error: (err) => {
        console.error('Error fetching categories', err);
      }
    });
  }


}
