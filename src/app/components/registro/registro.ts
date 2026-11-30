import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})
export class Registro {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly registroForm = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  protected hasError(controlName: 'nombre' | 'apellido' | 'email' | 'password', errorCode: string): boolean {
    const control = this.registroForm.controls[controlName];
    return control.touched && control.hasError(errorCode);
  }

  protected onSubmit(): void {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.successMessage.set(null);

    this.authService.register(this.registroForm.getRawValue()).subscribe({
      next: () => {
        this.successMessage.set('Usuario registrado con éxito. Redirigiendo al login...');
        this.registroForm.reset();
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1200);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
      },
    });
  }
}
