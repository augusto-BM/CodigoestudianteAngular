import { Component, inject } from '@angular/core';
import { AccesoService } from '../../Services/acceso.service';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { Usuario } from '../../Interfaces/Usuario';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule, 
    MatSelectModule
  ],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  private accesoService = inject(AccesoService);
  public router = inject(Router);
  private formBuilder = inject(FormBuilder);

  public hidePassword = true;
  public hideConfirmPassword = true;
  public loading = false;

  // Formulario de registro con validaciones
public formRegistro: FormGroup = this.formBuilder.group({
  nombreCompleto: ['', [Validators.required]],
  correoEmpleado: ['', [Validators.required, Validators.email]],
  correoUsuario: ['', [Validators.required, Validators.email]],
  nombreRol: ['', [Validators.required]], // <- aquí debe existir
  sueldo: ['', [Validators.required, Validators.min(0)]],
  fechaContrato: ['', [Validators.required]],
  clave: ['', [Validators.required, Validators.minLength(6)]],
  confirmClave: ['', [Validators.required]]
}, { validators: this.clavesIguales });

  // Valida que la clave y confirmación coincidan
  clavesIguales(group: FormGroup) {
    const clave = group.get('clave')?.value;
    const confirmClave = group.get('confirmClave')?.value;
    return clave === confirmClave ? null : { clavesDiferentes: true };
  }

  // Método principal de registro
  registrarse(): void {
    if (this.formRegistro.invalid) {
      alert('Revise los campos del formulario.');
      this.formRegistro.markAllAsTouched();
      return;
    }

    this.loading = true;

    const registroData: Usuario = {
      NombreCompleto: this.formRegistro.value.nombreCompleto,
      CorreoEmpleado: this.formRegistro.value.correoEmpleado,
      CorreoUsuario: this.formRegistro.value.correoUsuario,
      NombreRol: this.formRegistro.value.nombreRol, // "admin" o "empl"
      Sueldo: this.formRegistro.value.sueldo,
      FechaContrato: this.formRegistro.value.fechaContrato,
      Clave: this.formRegistro.value.clave
    };

    this.accesoService.registrarse(registroData).subscribe({
      next: (response: any) => {
        this.loading = false;

        if (response.isSucces) {
          alert(response.mensaje || 'Registro exitoso');
          this.router.navigate(['/login']);
        } else {
          alert(response.mensaje || 'No se pudo registrar');
        }
      },
      error: (error) => {
        this.loading = false;

        if (error.status === 409 && error.error) {
          // Conflicto: correo ya registrado
          alert(error.error.mensaje || 'El correo ya está registrado');
        } else if (error.status === 400 && error.error) {
          alert(error.error.mensaje || 'Datos inválidos');
        } else {
          console.error('Error al registrarse:', error);
          alert('Ocurrió un error en el servidor. Intente nuevamente.');
        }
      }
    });
  }

  login(): void {
      this.router.navigate(['/']);
    }
}