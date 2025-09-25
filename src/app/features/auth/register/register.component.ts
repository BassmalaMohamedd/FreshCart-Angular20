import { Component, inject, signal } from '@angular/core';
import {AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule,Validators} from '@angular/forms'
import { AuthService } from '../auth.service';
import { error } from 'console';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
 private auth : AuthService = inject(AuthService);
 private router : Router = inject(Router);

errorMessage= signal<string> ("");
isLoading = signal<boolean>(false);

  registerForm : FormGroup = new FormGroup({
    name:new FormControl(null , [Validators.required, Validators.minLength(3),Validators. maxLength(20)] ),
    email: new FormControl(null , [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^[A-z][a-z][0-9]{6}$/)]),
    rePassword: new FormControl(null , [Validators.required, Validators.pattern(/^[A-z][a-z][0-9]{6}$/)]),
    phone: new FormControl(null,[Validators.required, Validators.pattern(/^(01)[0125][0-9]{8}$/)]),
  }, this.hamada);



  hamada(g: AbstractControl){
     if(g.get('password')?.value===g.get('rePassword')?.value){
      return null;

     }
     else{
      return{notMatched:true}
      
     }

  }

  registerSubmit(){
    if(this.registerForm.valid){
      this.isLoading.set(true);
      this.auth.registerAPI(this.registerForm.value).subscribe({ next: (res: any) => {
          if(res.message=='success'){
            
            this.isLoading.set(false) ;
            this.router.navigate(['/login'])
          }
         } ,
         error: (err: any) =>{
          console.log(err.error.message)
          this.errorMessage.set(err.error.message);
          this.isLoading.set(false) ;
         },
       
      })
       
      }
    }
  
  
}
