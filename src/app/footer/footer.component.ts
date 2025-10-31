import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  public proyecto: any = {anio: '2025', nombreProyecto: 'Baber Shop Camilo'};
  public tecnologia: any = {leyenda: 'Pagina Web desarrollada con ', tec1: 'Angular ', tec2: 'Spring-Spring Boot'};
  public autor: string = ' Camilo Ortega';
  public telefono: string = ' 318 910 3655';
  
}
