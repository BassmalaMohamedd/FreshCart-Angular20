import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot.component.html'
})
export class ForgotComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  form = new FormGroup({ email: new FormControl('', [Validators.required, Validators.email]) });
  isLoading = signal(false);
  message = signal('');
  error = signal('');
  submit(){
    if (this.form.valid){
      this.isLoading.set(true);
      this.auth.forgotPassword(this.form.value.email as string).subscribe({
        next: (_res:any) => {
          this.message.set('Reset code sent. Check your email.');
          this.isLoading.set(false);
          this.router.navigate(['/auth/verify'], { queryParams: { email: this.form.value.email }});
        },
        error: (err:any) => {
          this.error.set(err?.error?.message || 'Failed to send reset code');
          this.isLoading.set(false);
        }
      })
    }
  }
}
