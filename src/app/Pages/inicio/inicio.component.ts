import { Component, inject } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {CommonModule} from '@angular/common';
import { EmpleadoService } from '../../Services/empleado.service';
import { Empleado } from '../../Models/Empleado';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [MatCardModule, MatTableModule, MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

  private empleadoServicio = inject(EmpleadoService);
  public listaEmpleados: Empleado[] = [];
  public displayColumns: string[] = ['idEmpleado', 'nombreCompleto', 'correo', 'sueldo', 'fechaContrato', 'acciones'];

  obtenerEmpleados() {
    this.empleadoServicio.lista().subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          this.listaEmpleados = data;
        } else {
          this.listaEmpleados = [];
        }
      },
      error: (err) => {
        console.log("Error:", err.message);
      }
    });
  }

  constructor(private router:Router) {
    this.obtenerEmpleados();
  }

  nuevoEmpleado(){
    this.router.navigate(['/empleado/0']);
  }

  editarEmpleado(id: number){
    this.router.navigate(['/empleado', id]);
  }

  eliminarEmpleado(id: number){
    if(confirm("¿Está seguro de eliminar este empleado?")){
      this.empleadoServicio.eliminar(id).subscribe({  
        next: () => {
          this.obtenerEmpleados();
        },
        error: (err) => {
          alert("Error al eliminar el empleado: " + err.message);
        }
      });
    }
  }
}
