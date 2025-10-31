import { Categoria } from "../../categorias/modelos/categoria";

export class ServicioBarberia
 {    
    id!: number;
    nombre!: string;
    descripcion!: string;
    precio!: number;
    duracion!: number;
    objCategoria: Categoria | null = null;
    imagenUrl!: string;
    estado!: boolean;
    
    constructor() {
        this.estado = true; // ✅ Por defecto activo
    }
}




