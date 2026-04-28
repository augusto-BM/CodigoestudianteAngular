export interface ResponseAcceso {
    success: boolean;
    message: string;
    token?: string; // El token es opcional, solo se incluirá si el acceso es exitoso
}