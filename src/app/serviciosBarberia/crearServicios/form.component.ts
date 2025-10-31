import { Component } from '@angular/core';
import { ServicioBarberia } from '../modelos/servicioBarberia';
import {  ServicioBarberiaService } from '../servicios/servicioBarberia.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';
import { HttpClientModule } from '@angular/common/http';
import { Categoria } from '../../categorias/modelos/categoria';
import { categoriaService } from '../../categorias/servicios/categoria.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule, CommonModule, SweetAlert2Module, HttpClientModule, RouterLink],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  public servicioBarberia: ServicioBarberia = new ServicioBarberia();
  public categorias: Categoria[] = [];
  public titulo: String = 'Crear servicio de barbería';

  constructor(private categoriaService: categoriaService, private servicioBarberiaService: ServicioBarberiaService, private router:Router) { }

  ngOnInit(): void {
    this.servicioBarberia.objCategoria = null;
    this.categoriaService.getCategorias().subscribe(
      categorias => this.categorias = categorias      
    );    
  }

  public crearServicioBarberia()
  {
    console.log("Creando servicio de barbería");
    this.servicioBarberiaService.create(this.servicioBarberia).subscribe(
     {
        next: (respose) => {
          console.log("Servicio de barbería creado exitosamente");
          console.log(this.servicioBarberia);
          this.router.navigate(['serviciosBarberia/listarServicios']),
          Swal.fire('Nuevo servicio',`Servicio ${respose.nombre} creado con éxito!`, 'success');
        },
        error: (err) => {
          console.error('Error al crear servicio de barbería:', err.message);
        }
      }
    )
      
  }
  // En tu componente.ts
onImageError(event: any) {
  event.target.src = 'https://via.placeholder.com/300x200?text=Imagen+no+disponible';
}

}