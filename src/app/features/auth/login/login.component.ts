import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
 private auth : AuthService = inject(AuthService);
 private router : Router = inject(Router);

errorMessage= signal<string> ("");
isLoading = signal<boolean>(false);

  loginForm : FormGroup = new FormGroup({
    
    email: new FormControl(null , [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^[A-z][a-z][0-9]{6}$/),

    ]),
   
  });


  
  loginSubmit(){
    if(this.loginForm.valid){
      this.isLoading.set(true);
      this.auth.loginAPI(this.loginForm.value).subscribe({ next: (res: any) => {
          if(res?.token){ localStorage.setItem('userToken', res.token); }
          else if(res?.data?.token){ localStorage.setItem('userToken', res.data.token); }
          this.auth.setUserData();
          this.router.navigate(['/']);
          this.isLoading.set(false)
          
          

          
          
          localStorage.setItem("userToken" ,res.token )
          
          this.auth.setUserData();
          
          this.router.navigate(['/home'])
          
         } ,
         error: (err: any) =>{
          console.log(err)
          this.errorMessage.set(err.error.message);
          this.isLoading.set(false)
          
         },
       
      })
       
      }
    }
}
