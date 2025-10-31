import { Component } from '@angular/core';
import { ServicioBarberia } from '../modelos/servicioBarberia';
import { ServicioBarberiaService } from '../servicios/servicioBarberia.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Categoria } from '../../categorias/modelos/categoria';
import { CommonModule } from '@angular/common';
import { categoriaService } from '../../categorias/servicios/categoria.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-form-actualizar',
  standalone: true,
  imports: [FormsModule,CommonModule, SweetAlert2Module, HttpClientModule, RouterLink],
  templateUrl: './form-actualizar.component.html',
  styleUrl: './form-actualizar.component.css'
})
export class FormActualizarComponent {
  public servicioBarberia: ServicioBarberia = new ServicioBarberia();
  public categorias: Categoria[] = [];
  public titulo: String = 'Actualizar servicio de barbería';

  constructor(
    private categoriaService: categoriaService, 
    private servicioBarberiaService: ServicioBarberiaService, 
    private router:Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    const servicioId = this.route.snapshot.paramMap.get('id');
  
    this.categoriaService.getCategorias().subscribe(categorias => {
      this.categorias = categorias;

      if (servicioId) {
        this.servicioBarberiaService.getServicioById(+servicioId).subscribe(servicio => {
          // Reasignar la categoría del servicio con la misma instancia del arreglo
          this.servicioBarberia = servicio;
          if (servicio.objCategoria !== null && servicio.objCategoria !== undefined) {
            this.servicioBarberia.objCategoria = this.categorias.find(cat => cat.id === servicio.objCategoria?.id) || null;
          }
        });
      }
    });
  }
  

  public actualizarServicioBarberia(): void {
    console.log("Actualizando servicio de barbería", this.servicioBarberia);
    this.servicioBarberiaService.update(this.servicioBarberia).subscribe(
      response => {
        console.log("Servicio de barbería actualizado exitosamente");
        this.router.navigate(['serviciosBarberia/listarServicios']);
        Swal.fire('Servicio de barbería actualizado', `Servicio de barbería ${response.nombre} actualizado con éxito!`, 'success');
      },
      error => {
        console.error('Error al actualizar el servicio de barbería:', error);
      }
    );
  }

}
