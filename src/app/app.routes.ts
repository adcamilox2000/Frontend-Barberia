import { Routes } from '@angular/router';
import { ServicioComponent } from './serviciosBarberia/listarServicios/servicios.component';
import { FormComponent } from './serviciosBarberia/crearServicios/form.component';
import { FormActualizarComponent } from './serviciosBarberia/actualizarServicios/form-actualizar.component';
import { ListarPorCategoriasComponent } from './serviciosBarberia/listarPorCategorias/listarPorCategorias.component';
import { OfertasComponent } from './serviciosBarberia/ofertas/ofertas.component';
import { AyudaComponent } from './serviciosBarberia/ayuda/ayuda.component';
import { CuponesComponent } from './serviciosBarberia/cupones/cupones.component';

export const routes: Routes = [
    {path: '', redirectTo: '/serviciosBarberia/listarServicios', pathMatch: 'full'},
    {path: 'serviciosBarberia/listarServicios', component: ServicioComponent},
    {path: 'serviciosBarberia/crearServicios', component: FormComponent},
    {path: 'serviciosBarberia/actualizarServicios/:id', component: FormActualizarComponent },
    {path: 'serviciosBarberia/listarPorCategorias', component: ListarPorCategoriasComponent},
    {path: 'serviciosBarberia/ofertas', component: OfertasComponent},
    {path: 'serviciosBarberia/cupones', component: CuponesComponent},
    {path: 'serviciosBarberia/ayuda', component: AyudaComponent}
];

