// src/app/register/register.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

// Validador personalizado: contraseñas iguales
function passwordsMatch(control: AbstractControl): ValidationErrors | null {
  const pass    = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return pass === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  private fb          = inject(FormBuilder);
  private authService = inject(AuthService);
  private router      = inject(Router);

  registerForm: FormGroup = this.fb.group({
    nombre:          ['', Validators.required],
    apellido:        ['', Validators.required],
    email:           ['', [Validators.required, Validators.email]],
    password:        ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordsMatch });

  loading         = false;
  errorMessage    = '';
  successMessage  = '';
  showPassword    = false;

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading      = true;
    this.errorMessage = '';

    const { nombre, apellido, email, password } = this.registerForm.value;

    try {
      await this.authService.register({ nombre, apellido, email, password });
      this.successMessage = '¡Cuenta creada! Redirigiendo...';
      setTimeout(() => this.router.navigate(['/dashboard']), 1500);
    } catch (err: any) {
      this.errorMessage = this.traducirError(err.code);
    } finally {
      this.loading = false;
    }
  }

  private traducirError(code: string): string {
    const errores: Record<string, string> = {
      'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
      'auth/invalid-email':        'El correo no es válido.',
      'auth/weak-password':        'La contraseña debe tener al menos 6 caracteres.'
    };
    return errores[code] || 'Error al registrarse. Intenta de nuevo.';
  }
}