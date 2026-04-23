import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../servicios/auth';
import { User } from '../../models/user';
import { FormValidable } from '../../models/formValidable';

@Component({
  selector: 'app-formulario-ingreso',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './formulario-ingreso.html',
  styleUrl: './formulario-ingreso.css',
})
export class FormularioIngreso implements OnInit, FormValidable {

  registrado = false;
  form!: FormGroup;
  roles = ['admin', 'user'];

  constructor(private auth: Auth) {}
  
  isValid(): boolean {
    return this.form.valid;
  }

  isSaved(): boolean {
    return this.registrado;
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      role: new FormControl('', Validators.required)
    });
  }

  registrarUsuario() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.auth.register(this.form.value as User);
    this.registrado = true;
  }


}
