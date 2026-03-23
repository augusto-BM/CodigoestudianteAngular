import { Component, inject, Input, OnInit } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmpleadoService } from '../../Services/empleado.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-empleado',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './empleado.component.html',
  styleUrl: './empleado.component.css',
})
export class EmpleadoComponent implements OnInit {
  @Input() idEmpleado: number = 0;
  private empleadoServicio = inject(EmpleadoService);
  public formBuilder = inject(FormBuilder);

  public formEmpleado: FormGroup = this.formBuilder.group({
    idEmpleado: [0],
    nombreCompleto: ['', [Validators.required]], // Obligatorio
    correo: ['', [Validators.required, Validators.email]], // Obligatorio y formato email
    sueldo: [0, [Validators.required, Validators.min(1)]], // Obligatorio y mayor a 0
    fechaContrato: ['', [Validators.required]], // Obligatorio
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  // Método para cargar los datos del empleado cuando inicializa el componente
  ngOnInit(): void {
    // Tomar idEmpleado desde la ruta
    this.idEmpleado = Number(this.route.snapshot.paramMap.get('id'));
    //console.log('idEmpleado desde ruta:', this.idEmpleado);

    if (this.idEmpleado && this.idEmpleado > 0) {
      //console.log('Cargando datos del empleado...');
      this.empleadoServicio.obtener(this.idEmpleado).subscribe({
        next: (data: any) => {
          //console.log('Datos recibidos del backend:', data);

          this.formEmpleado.patchValue({
            idEmpleado: data.idEmpleado,
            nombreCompleto: data.nombreCompleto,
            correo: data.correo,
            sueldo: data.sueldo,
            fechaContrato: data.fechaContrato
              ? new Date(data.fechaContrato).toISOString().substring(0, 10)
              : '',
          });

          //console.log('Form empleado actualizado:', this.formEmpleado.value);
        },
        error: (err) => {
          console.error('Error al cargar el empleado:', err);
        },
      });
    } else {
      console.log('Creando nuevo empleado, formulario vacío');
    }
  }

  // Crea una variable de control
  public cargando: boolean = false;

  guardarEmpleado() {
    // CAPA 1: Validar formulario y evitar múltiples clics
    if (this.formEmpleado.invalid || this.cargando) return;

    this.cargando = true; // Bloqueamos nuevas ejecuciones

    // 2. Clonamos los datos y aplicamos el parche de zona horaria para la fecha
    const empleadoData = { ...this.formEmpleado.value };

    if (empleadoData.fechaContrato) {
      const fechaLocal = new Date(empleadoData.fechaContrato);
      // Ajuste para evitar que la fecha "retroceda" un día al convertir a UTC
      empleadoData.fechaContrato = new Date(
        fechaLocal.getTime() + fechaLocal.getTimezoneOffset() * 60000,
      ).toISOString();
    }

    // 3. Lógica de Envío
    if (this.idEmpleado === 0) {
      // CREAR NUEVO
      this.empleadoServicio.crear(empleadoData).subscribe({
        next: (res) => {
          alert('Empleado creado con éxito');
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.cargando = false; // Liberamos en caso de error para que pueda reintentar
          console.error('Error del servidor:', err.error);
          alert(
            'Error al crear: ' + (err.error?.mensaje || 'Revisa los datos'),
          );
        },
      });
    } else {
      // EDITAR EXISTENTE
      this.empleadoServicio.editar(this.idEmpleado, empleadoData).subscribe({
        next: () => {
          alert('Empleado actualizado');
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.cargando = false; // Liberamos en caso de error
          alert('Error al editar');
        },
      });
    }
  }

  volver() {
    this.router.navigate(['/']);
  }
}
