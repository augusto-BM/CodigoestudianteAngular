import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AppSettings } from '../Settings/appsettings';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  private http = inject(HttpClient);
  private apiUrl = AppSettings.API + '/empleado';

  constructor() { }

  lista(){
    return this.http.get(this.apiUrl);
  }

  obtener(id: number){
    return this.http.get(`${this.apiUrl}/${id}`);
  } 

  crear(empleado: any){
    return this.http.post(this.apiUrl, empleado);
  }

  editar(id: number, empleado: any){
    return this.http.put(`${this.apiUrl}/${id}`, empleado);
  }

  eliminar(id: number){
    return this.http.delete<any>(`${this.apiUrl}/${id}`, { observe: 'response' as const });
  }

}
