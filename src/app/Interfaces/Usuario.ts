export interface Usuario {
  // Usuario
  NombreRol: string;
  CorreoUsuario: string;
  Clave: string;

  // Empleado
  NombreCompleto: string;
  CorreoEmpleado: string;
  Sueldo: number;
  FechaContrato: string; // DateTime → string
}