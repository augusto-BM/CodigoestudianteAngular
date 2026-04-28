import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { AccesoService } from '../../Services/acceso.service';


@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  // Recibir el usuario desde el componente padre
  @Input() usuario: any;

  // Inyectar el servicio de acceso para manejar el logout
  constructor(private accesoService: AccesoService) {}
  cerrarSesion(): void {
    const confirmado = confirm('¿Estás seguro que deseas cerrar sesión?');
    if (confirmado) {
      this.accesoService.logout();
    }
  }
}