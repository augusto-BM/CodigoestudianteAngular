import { Routes } from '@angular/router';
import { InicioComponent } from './Pages/inicio/inicio.component';
import { EmpleadoComponent } from './Pages/empleado/empleado.component';

import { LoginComponent } from './Pages/login/login.component';
import { RegistroComponent } from './Pages/registro/registro.component';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { BienvenidoComponent } from './Pages/bienvenido/bienvenido.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './custom/auth.guard';
import { loginGuard } from './custom/login.guard';

/* export const routes: Routes = [
    {path: '', component:InicioComponent}, // Si la ruta es vacía, redirige al inicio
    {path: 'inicio', component:InicioComponent}, // Ruta para el componente de inicio
    {path: 'empleado/:id', component:EmpleadoComponent},
]; */

export const routes: Routes = [
  // Páginas públicas (sin layout)
  { path: '', component: LoginComponent, canActivate: [loginGuard] }, // Si la ruta es vacía, redirige al inicio
  { path: 'registro', component: RegistroComponent, canActivate: [loginGuard] }, // Ruta para el componente de registro

  // 🔐  Páginas privadas con layout y guard
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'bienvenido', component: BienvenidoComponent, canActivate: [authGuard] }, // Ruta para el componente de inicio
      { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    ],
  },
  // 🔄 Ruta comodín (opcional)
  { path: '**', redirectTo: '' }, // Redirige a login si la ruta no existe
];
