  import { Component, inject } from '@angular/core';
  import { AccesoService } from '../../Services/acceso.service';
  import { Router } from '@angular/router';
  import { Login } from '../../Interfaces/Login';

  import { MatFormFieldModule } from '@angular/material/form-field';
  import { MatInputModule } from '@angular/material/input';
  import { MatButtonModule } from '@angular/material/button';
  import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
  import { CommonModule } from '@angular/common';
  import { MatIconModule } from '@angular/material/icon';

  import {
    FormBuilder,
    FormGroup,
    ReactiveFormsModule,
    Validators,
  } from '@angular/forms';

  @Component({
    selector: 'app-login',
    imports: [
      CommonModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatIconModule
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
  })
  export class LoginComponent {
    public hidePassword = true;

    private accesoService = inject(AccesoService);
    private router = inject(Router);
    private formBuilder = inject(FormBuilder);

    public formLogin: FormGroup = this.formBuilder.group({
      correo: ['', [Validators.required, Validators.email]],
      clave: ['', [Validators.required, Validators.minLength(6)]]
    });

    public loading = false;

    // Método principal de login
    iniciarSesion(): void {
      if (this.formLogin.invalid) {
        alert('Datos no válidos. Por favor, revise los campos.');
        this.formLogin.markAllAsTouched();
        return;
      }

      this.loading = true;

      const loginData: Login = {
        correo: this.formLogin.value.correo,
        clave: this.formLogin.value.clave
      };

      this.accesoService.login(loginData).subscribe({
        next: (response: any) => {
          this.loading = false;

          if (response.isSucces && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('usuario', JSON.stringify(response.usuario));
            console.log('Login exitoso:', response.usuario);
            this.router.navigate(['/bienvenido']);
          } else {
            // Caso raro: la API devuelve 200 pero isSucces = false
            alert(response.mensaje || 'No se pudo iniciar sesión');
            this.formLogin.reset();
          }
        },
        error: (error) => {
          this.loading = false;

          // Usuario o contraseña incorrectos (401)
          if (error.status === 401 && error.error) {
            alert(error.error.mensaje || 'Usuario o contraseña incorrectosssss');
          }
          // Error de validación o bad request
          else if (error.status === 400 && error.error) {
            alert(error.error.mensaje || 'Datos inválidos');
          }
          // Error del servidor u otros
          else {
            console.error('Error al iniciar sesión:', error);
            alert('Ocurrió un error en el servidor. Intente nuevamente.');
          }

          this.formLogin.reset();
        }
      });
    }

    registrarse(): void {
      this.router.navigate(['/registro']);
    }
  }