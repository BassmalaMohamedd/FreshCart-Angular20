import { Component, inject, signal, WritableSignal } from '@angular/core';
import { BrandsService } from '../../../core/services/brands/brands.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-brands',
  imports: [CommonModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
    brandList:WritableSignal<any[]>=signal ([]);
  
   private brandsService:BrandsService=inject(BrandsService);

   ngOnInit(){
    this.brandsService.getAllBrands().subscribe({
      next:(res)=>{
        console.log(res)
        this.brandList.set(res?.data ?? [])

      },
      error:(err)=> {
         console.log('Error fetching brands',err);
      }
    })
   }

   
}
