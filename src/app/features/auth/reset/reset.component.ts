import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-reset',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './reset.component.html'
})
export class ResetComponent {
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  email = '';
  token = '';
  form = new FormGroup({
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirm: new FormControl('', [Validators.required])
  });
  isLoading = signal(false);
  message = signal('');
  error = signal('');

  ngOnInit(){
    this.route.queryParams.subscribe(params => {
      this.email = params['email'] || '';
      this.token = params['token'] || '';
    });
  }

  goLogin(){ this.router.navigate(['/auth/login']); }

  submit(){
    if (this.form.valid){
      if (this.form.value.password !== this.form.value.confirm){
        this.error.set('Passwords do not match');
        return;
      }
      this.isLoading.set(true);
      const payload = { email: this.email, password: this.form.value.password as string, token: this.token || undefined };
      this.auth.resetPassword(payload).subscribe({
        next: (_res:any) => {
          this.message.set('Password reset successful. You can now login.');
          this.isLoading.set(false);
        },
        error: (err:any) => {
          this.error.set(err?.error?.message || 'Failed to reset password');
          this.isLoading.set(false);
        }
      });
    }
  }
}
