import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BACKEND_URL } from '../../../../app.config';
import IThought from '../../../../interfaces/thought';

@Injectable({
    providedIn: 'root',
})
export class MuralThinlService {
    constructor(private readonly http: HttpClient) {}

    public findThoughts(): Observable<IThought[]> {
        return this.http.get<IThought[]>(BACKEND_URL);
    }
}
