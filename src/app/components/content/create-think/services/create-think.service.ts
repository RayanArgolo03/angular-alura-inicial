import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AppRoutes } from '../../../../enums/app-routes/app-routes.enum';
import IThought from '../../../../interfaces/thought';
import { HttpClient } from '@angular/common/http';
import { BACKEND_URL } from '../../../../app.config';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class CreateThinkService {
    private static readonly DEFAULT_FIELD_MESSAGE = 'An example';

    constructor(
        private readonly router: Router,
        private readonly http: HttpClient
    ) {}

    public getThoughtField(field: string): string {
        return this.isEmptyField(field)
            ? CreateThinkService.DEFAULT_FIELD_MESSAGE
            : field;
    }

    public save(thought: IThought): Observable<IThought> {
        return this.http.post<IThought>(BACKEND_URL, thought);
    }

    public redirect(thought: IThought): void {
        if (!this.isEmptyThought(thought)) {
            const wantLeave = window.confirm('Abandon current thinking?');
            if (!wantLeave) return;
        }

        this.router.navigate([AppRoutes.MuralThink]);
    }

    public isEmptyThought(thought: IThought): boolean {
        return Object.values(thought).every((value) =>
            this.isEmptyField(value)
        );
    }

    private isEmptyField(field: string): boolean {
        return field.trim() === '';
    }
}
