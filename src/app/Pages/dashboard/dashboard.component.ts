import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';

import { Producto } from '../../Interfaces/Producto';
import { ResponseProducto } from '../../Interfaces/ResponseProducto';
import { ProductoService } from '../../Services/producto.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = [
    'idProducto',
    'nombre',
    'marca',
    'precio',
    'idUsuario',
    'acciones',
  ];
  dataSource = new MatTableDataSource<Producto>([]);

  @ViewChild('paginator') paginator: any;
  @ViewChild('sort') sort: any;

  constructor(private productoService: ProductoService) {}

  get isDataEmpty(): boolean {
    return this.dataSource.data.length === 0;
  }

  ngOnInit(): void {
    this.cargarProductos();
  }

  ngAfterViewInit(): void {
    if (this.dataSource) {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    }
  }

  cargarProductos(): void {
  this.productoService.lista().subscribe({
    next: (response: ResponseProducto) => {
      // Asegúrate de que sea un array
      const productos = Array.isArray(response.values) ? response.values : [];
      console.log('Productos cargados:', productos);

      this.dataSource.data = productos;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    },
    error: (err) => {
      console.error('Error al cargar productos', err);
    },
  });
}

  editarProducto(producto: Producto) {
    console.log('Editar', producto);
  }

  eliminarProducto(producto: Producto) {
    console.log('Eliminar', producto);
  }
}
