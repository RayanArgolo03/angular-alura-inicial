import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppRoutes } from '../../../enums/app-routes/app-routes.enum';

@Component({
    selector: 'app-page-not-found',
    imports: [RouterLink],
    templateUrl: './page-not-found.component.html',
    styleUrl: './page-not-found.component.css',
})
export class PageNotFoundComponent {
    protected readonly redirectRoute = '/' + AppRoutes.CreateThink;
}
