import { Routes } from '@angular/router';
import { UserManagement } from './features/user-management/user-management';
import { NotFound } from './shared/not-found/not-found';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [

    {
        'path': "",
        'redirectTo' : 'dashboard',
        'pathMatch' : 'full'
    },
    {
        'path': 'dashboard',
        'component' : Dashboard
    },
    {
        'path': "users-management",
        'component' : UserManagement
    },
    {
        'path': '**',
        'component' :NotFound
    }

];
