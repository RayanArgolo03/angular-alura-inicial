import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import IThought from '../../../../interfaces/thought';
import { BACKEND_URL } from '../../../../app.config';
import { find, Observable } from 'rxjs';

enum ClassesThinkComponent {
    SmallThinkClass = 'pensamento-p',
    LargeThinkClass = 'pensamento-g',
}

@Injectable({
    providedIn: 'root',
})
export class ThinkService {
    private static readonly SMALL_THINK_LIMIT: number = 256;

    constructor(private readonly http: HttpClient) {}

    public setClass(content: string): string {
        const isLargeContent = content.length > ThinkService.SMALL_THINK_LIMIT;

        return isLargeContent
            ? ClassesThinkComponent.LargeThinkClass
            : ClassesThinkComponent.SmallThinkClass;
    }

    public delete(id: number): Observable<IThought> {
        const deleteUrl = `${BACKEND_URL}/${id}`;
        return this.http.delete<IThought>(deleteUrl);
    }
}
