import { Component } from '@angular/core';
import { ServicioBarberia } from '../modelos/servicioBarberia';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ServicioBarberiaService } from '../servicios/servicioBarberia.service';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink, HttpClientModule, SweetAlert2Module],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServicioComponent {

  serviciosBarberia: ServicioBarberia[] = [];

  constructor(private objServicioBarberiaService: ServicioBarberiaService, private router: Router) {}

  ngOnInit(): void {
    this.objServicioBarberiaService.getServiciosBarberia().subscribe(
      servicios => {
        console.log("listando servicios de barbería");
        this.serviciosBarberia = servicios;
      }
    );
  }

  editarServicioBarberia(id: number): void {
    this.router.navigate(['/serviciosBarberia/actualizarServicios', id]);
  }

  eliminarServicioBarberia(id: number): void {
    Swal.fire({
      title: '¿Desea eliminar el servicio de barbería?',
      text: "La eliminación no se puede revertir",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.objServicioBarberiaService.deleteServicio(id).subscribe(() => {
          this.serviciosBarberia = this.serviciosBarberia.filter(servicio => servicio.id !== id);
          Swal.fire(
            'Eliminado',
            'El servicio de barbería ha sido eliminado exitosamente',
            'success'
          );
        });
      } else {
        console.log("Eliminación cancelada");
      }
    });
  }

  // ✅ NUEVO MÉTODO: Cambiar estado del servicio
  cambiarEstadoServicio(servicio: ServicioBarberia): void {
    const nuevoEstado = !servicio.estado;
    const textoAccion = nuevoEstado ? 'activar' : 'desactivar';
    
    Swal.fire({
      title: `¿Desea ${textoAccion} el servicio?`,
      text: `El servicio "${servicio.nombre}" será ${nuevoEstado ? 'activado' : 'desactivado'}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        // Actualizar el servicio con el nuevo estado
        servicio.estado = nuevoEstado;
        this.objServicioBarberiaService.update(servicio).subscribe({
          next: (response) => {
            Swal.fire(
              'Estado actualizado',
              `El servicio ha sido ${nuevoEstado ? 'activado' : 'desactivado'} exitosamente`,
              'success'
            );
            // Actualizar la lista para reflejar el cambio
            const index = this.serviciosBarberia.findIndex(s => s.id === servicio.id);
            if (index !== -1) {
              this.serviciosBarberia[index] = response;
            }
          },
          error: (err) => {
            console.error('Error al cambiar estado:', err);
            servicio.estado = !nuevoEstado; // Revertir el cambio en caso de error
            Swal.fire(
              'Error',
              'No se pudo cambiar el estado del servicio',
              'error'
            );
          }
        });
      }
    });
  }
}