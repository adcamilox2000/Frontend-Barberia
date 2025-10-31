import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import { ServicioBarberia } from '../modelos/servicioBarberia';
import { catchError, Observable, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { Console } from 'node:console';
import { ErrorRetornado } from '../../excepciones/errorRetornado';


@Injectable({
  providedIn: 'root'
})
export class ServicioBarberiaService {

  private httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  private urlEndPoint: string = 'http://localhost:5000/api/Servicios';

  constructor(private http: HttpClient) { }

  getServiciosBarberia(): Observable<ServicioBarberia[]> {
    console.log("Listando servicios de barbería desde el servicio");
    return this.http.get<ServicioBarberia[]>(this.urlEndPoint);
  }

  create(servicio: ServicioBarberia): Observable<ServicioBarberia> {
    console.log("Creando desde el servicio");
    return this.http.post<ServicioBarberia>(this.urlEndPoint, servicio, {headers: this.httpHeaders}).pipe(
      catchError(this.handleError)  
    );
  }   

  update(servicio: ServicioBarberia): Observable<ServicioBarberia> {
    console.log("Actualizando servicio de barbería desde el servicio", servicio);
    return this.http.put<ServicioBarberia>(`${this.urlEndPoint}/editar/${servicio.id}`, servicio, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)  
    );
  }

  deleteServicio(id: number): Observable<void> {
    console.log("Eliminando servicio de barbería desde el servicio");
    return this.http.delete<void>(`${this.urlEndPoint}/${id}`, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)  
    ); 
  }

  getServicioById(id: number): Observable<ServicioBarberia> {
    console.log("Obteniendo servicio de barbería con ID:", id);
    return this.http.get<ServicioBarberia>(`${this.urlEndPoint}/${id}`);
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 400 || error.status ===404) { 
      const codigoError = error.error.codigoError;
      const mensajeError = error.error.mensaje;
      const codigoHttp = error.error.codigoHttp;
      const url = error.error.url;
      const metodo = error.error.metodo

      console.error(`Error ${codigoHttp} en ${metodo} ${url}: ${mensajeError} (Código: ${codigoError})`);
      
      Swal.fire({
        icon: 'error',
        title: '¡Error!',
        text: mensajeError, 
        confirmButtonText: 'Cerrar'
      });

      return throwError(() => new Error(mensajeError));
    } else {      
      return throwError(() => new Error('Ocurrió un error inesperado.'));
    }
  }
}

