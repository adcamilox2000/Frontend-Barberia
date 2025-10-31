import { Component, OnInit } from '@angular/core';
import { ServicioBarberia } from '../modelos/servicioBarberia';
import { Categoria } from '../modelos/categoria';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ServicioBarberiaService } from '../servicios/servicioBarberia.service';
import { CategoriaService } from '../servicios/categoria.service';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-listar-por-categorias',
  standalone: true,
  imports: [CommonModule, RouterLink, HttpClientModule, SweetAlert2Module],
  templateUrl: './listarPorCategorias.component.html',
  styleUrls: ['./listarPorCategorias.component.css']
})
export class ListarPorCategoriasComponent implements OnInit {
  
  servicios: ServicioBarberia[] = [];
  categorias: Categoria[] = [];
  categoriaSeleccionada: number | null = null;
  serviciosFiltrados: ServicioBarberia[] = [];

  constructor(
    private servicioBarberiaService: ServicioBarberiaService,
    private categoriaService: CategoriaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarServicios();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
        Swal.fire('Error', 'No se pudieron cargar las categorías', 'error');
      }
    });
  }

  cargarServicios(): void {
    this.servicioBarberiaService.getServiciosBarberia().subscribe({
      next: (data) => {
        // ✅ FILTRAR SOLO SERVICIOS ACTIVOS
        this.servicios = data.filter(servicio => servicio.estado === true);
        this.serviciosFiltrados = this.servicios;
      },
      error: (err) => {
        console.error('Error al cargar servicios:', err);
        Swal.fire('Error', 'No se pudieron cargar los servicios', 'error');
      }
    });
  }

  filtrarPorCategoria(categoriaId: number | null): void {
    this.categoriaSeleccionada = categoriaId;
    
    if (categoriaId === null) {
      // ✅ MOSTRAR SOLO SERVICIOS ACTIVOS
      this.serviciosFiltrados = this.servicios.filter(servicio => servicio.estado === true);
    } else {
      // ✅ FILTRAR POR CATEGORÍA Y SOLO SERVICIOS ACTIVOS
      this.serviciosFiltrados = this.servicios.filter(
        servicio => servicio.objCategoria?.id === categoriaId && servicio.estado === true
      );
    }
  }

  getNombreCategoria(): string {
    if (this.categoriaSeleccionada === null) {
      return 'Todos los Servicios';
    }
    const categoria = this.categorias.find(c => c.id === this.categoriaSeleccionada);
    return categoria?.nombre || 'Servicios';
  }

  // ✅ CONTAR SOLO SERVICIOS ACTIVOS POR CATEGORÍA
  contarServiciosPorCategoria(categoriaId: number): number {
    return this.servicios.filter(
      s => s.objCategoria?.id === categoriaId && s.estado === true
    ).length;
  }

  verDetalle(id: number): void {
    this.router.navigate(['/servicios', id]);
  }

  eliminarServicio(servicio: ServicioBarberia): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Deseas eliminar el servicio "${servicio.nombre}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.servicioBarberiaService.deleteServicio(servicio.id).subscribe({
          next: () => {
            this.servicios = this.servicios.filter(s => s.id !== servicio.id);
            this.filtrarPorCategoria(this.categoriaSeleccionada);
            Swal.fire('Eliminado', 'El servicio ha sido eliminado', 'success');
          },
          error: (err) => {
            console.error('Error al eliminar:', err);
            Swal.fire('Error', 'No se pudo eliminar el servicio', 'error');
          }
        });
      }
    });
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/300x200?text=Sin+Imagen';
  }
}