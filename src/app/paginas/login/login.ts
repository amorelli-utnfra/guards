import { Component } from '@angular/core';
import { Auth } from '../../servicios/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  mensaje: string | null = null;

  constructor(private auth: Auth) {}

  loginUser() {
    const user: User = {
      name: 'Usuario',
      email: 'user@email.com',
      role: 'user'
    };
    this.auth.register(user);
    this.mensaje = 'Ahora está logueado como usuario';
  }

  loginAdmin() {
    const admin: User = {
      name: 'Admin',
      email: 'admin@email.com',
      role: 'admin'
    };
    this.auth.register(admin);
    this.mensaje = 'Ahora está logueado como admin';
    console.log(this.auth.user());
  }
}
