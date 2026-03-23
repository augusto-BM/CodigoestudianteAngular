import { Routes } from '@angular/router';
import { InicioComponent } from './Pages/inicio/inicio.component';
import { EmpleadoComponent } from './Pages/empleado/empleado.component';

export const routes: Routes = [
    {path: '', component:InicioComponent}, // Si la ruta es vacía, redirige al inicio
    {path: 'inicio', component:InicioComponent}, // Ruta para el componente de inicio
    {path: 'empleado/:id', component:EmpleadoComponent},
];
