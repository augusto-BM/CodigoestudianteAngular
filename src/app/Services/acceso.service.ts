import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AppSettings } from '../Settings/appsettings';

import { Usuario } from '../Interfaces/Usuario';
import { Login } from '../Interfaces/Login';
import { ResponseAcceso } from '../Interfaces/ResponseAcceso';

import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AccesoService {

  private http = inject(HttpClient);
  private apiUrl = AppSettings.API + '/Acceso';
  private router = inject(Router);

  constructor() { }

  registrarse(usuario: Usuario): Observable<ResponseAcceso> {
    return this.http.post<ResponseAcceso>(
      `${this.apiUrl}/Registrarse`,
      usuario
    );
  }

  login(login: Login): Observable<ResponseAcceso> {
    return this.http.post<ResponseAcceso>(
      `${this.apiUrl}/Login`,
      login
    );
  }

  validarToken(token: string): Observable<ResponseAcceso> {
      return this.http.get<ResponseAcceso>(
      `${this.apiUrl}/ValidarToken`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
  }

  logout(): void {
    // Borrar token y usuario
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    // Redirigir a login
    this.router.navigate(['/']);
  }
}