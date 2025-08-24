import { Routes } from '@angular/router';
import { AccesoriosComponent } from './Components/accesorios/accesorios.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [

    {path: 'home', component: HomeComponent},
    {path: 'accesorios', component: AccesoriosComponent}
];
