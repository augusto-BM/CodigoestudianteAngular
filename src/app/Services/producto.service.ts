import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppSettings } from '../Settings/appsettings';
import { ResponseProducto } from '../Interfaces/ResponseProducto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient);
  private apiUrl = AppSettings.API + '/producto';

  lista(): Observable<ResponseProducto> {
    return this.http.get<ResponseProducto>(`${this.apiUrl}/Lista`);
  }
}