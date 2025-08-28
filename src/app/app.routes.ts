import { Routes } from '@angular/router';
import { CreateThinkComponent } from './components/content/create-think/create-think.component';
import { MuralThinkComponent } from './components/content/mural-think/mural-think.component';
import { PageNotFoundComponent } from './components/content/page-not-found/page-not-found.component';
import { AppRoutes } from './enums/app-routes/app-routes.enum';
import { DeleteThinkComponent } from './components/content/delete-think/delete-think.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: AppRoutes.CreateThink,
        pathMatch: 'full',
    },
    {
        path: AppRoutes.CreateThink,
        component: CreateThinkComponent,
    },
    {
        path: AppRoutes.MuralThink,
        component: MuralThinkComponent,
    },
    {
        path: '**',
        component: PageNotFoundComponent,
    },
];
