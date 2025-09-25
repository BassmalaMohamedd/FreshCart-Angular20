import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './verify.component.html'
})
export class VerifyComponent {
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  email = '';
  form = new FormGroup({ code: new FormControl('', [Validators.required]) });
  isLoading = signal(false);
  error = signal('');
  ngOnInit(){
    this.route.queryParams.subscribe(params => { this.email = params['email'] || ''; });
  }
  submit(){
    if (this.form.valid){
      this.isLoading.set(true);
      this.auth.verifyResetCode(this.email, this.form.value.code as string).subscribe({
        next: (res:any) => {
          const token = res?.data?.token || res?.token || this.form.value.code as string;
          this.router.navigate(['/auth/reset'], { queryParams: { email: this.email, token }});
          this.isLoading.set(false);
        },
        error: (err:any) => {
          this.error.set(err?.error?.message || 'Invalid code');
          this.isLoading.set(false);
        }
      })
    }
  }
  resend(){ this.router.navigate(['/auth/forgot'], { queryParams: { email: this.email }}); }
}
