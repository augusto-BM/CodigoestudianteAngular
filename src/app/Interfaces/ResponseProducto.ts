import { Producto } from "./Producto";
export interface ResponseProducto {
    values: Producto[];
    total?: number;
    mensaje?: string;
}