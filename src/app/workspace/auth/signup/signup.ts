import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { LucideEye, LucideEyeOff, LucidePackage } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { createSignupForm } from '../helpers/signup-form.factory';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { toast } from 'ngx-sonner';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [LucidePackage, RouterLink, ReactiveFormsModule, LucideEyeOff, LucideEye],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  signupForm = createSignupForm();

  loading = false;
  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.loading = true;

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const payload = this.signupForm.getRawValue();
    this.authService.signup(payload).subscribe({
      next: (response) => {
        toast.success(response.message);
        this.loading = false;
        this.cdr.detectChanges();
        this.signupForm.reset();
        //   will redirect to signin
      },
      error: (error: HttpErrorResponse) => {
        toast.error(error.error.message);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
