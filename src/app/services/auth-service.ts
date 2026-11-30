import { Service } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { LoginRequest } from '../models/login-request';
import { RegistroRequest } from '../models/registro-request';
import { User } from '../models/user';

@Service()
export class AuthService {
  private readonly users: User[] = [];
  private nextId = 1;

  register(request: RegistroRequest): Observable<User> {
    const emailNormalized = request.email.trim().toLowerCase();
    const exists = this.users.some((u) => u.email.toLowerCase() === emailNormalized);

    if (exists) {
      return throwError(() => new Error('El email ingresado ya se encuentra registrado.'));
    }

    const newUser: User = {
      id: this.nextId++,
      nombre: request.nombre.trim(),
      apellido: request.apellido.trim(),
      email: emailNormalized,
      password: request.password,
    };

    this.users.push(newUser);
    return of(newUser);
  }

  login(request: LoginRequest): Observable<User> {
    const emailNormalized = request.email.trim().toLowerCase();
    const user = this.users.find(
      (u) => u.email.toLowerCase() === emailNormalized && u.password === request.password,
    );

    if (!user) {
      return throwError(() => new Error('Credenciales inválidas. Verificá tu email y contraseña.'));
    }

    return of(user);
  }
}
