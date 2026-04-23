import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { roleAdminGuard } from './guards/role-admin-guard';
import { adminChildGuard } from './guards/admin-child-guard';
import { roleGuard } from './guards/role-guard';
import { formGuard } from './guards/form-guard';
import { formSavedGuard } from './guards/form-saved-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./paginas/home/home').then(m => m.Home),
        canActivate: [authGuard]
    },
    {
        path: 'login',
        loadComponent: () => import('./paginas/login/login').then(m => m.Login)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./paginas/dashboard-admin/dashboard-admin').then(m => m.DashboardAdmin),
        data: { expectedRole: 'admin' },
        canMatch: [roleGuard]
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./paginas/dashboard-usuario/dashboard-usuario').then(m => m.DashboardUsuario),
    },
    {
        path: 'registro',
        loadComponent: () => import('./paginas/formulario-ingreso/formulario-ingreso').then(m => m.FormularioIngreso),
        canDeactivate: [formGuard, formSavedGuard]
    },
    {
        path: 'padre',
        loadComponent: () => import('./paginas/padre/padre').then(m => m.Padre),
        canActivateChild: [adminChildGuard],
        children: [
            {
                path: 'hijo',
                loadComponent: () => import('./paginas/hijo/hijo').then(m => m.Hijo)
            }
        ]
    },
    {
        path: '**',
        loadComponent: () => import('./paginas/error/error').then(m => m.Error)
    }
    

];
