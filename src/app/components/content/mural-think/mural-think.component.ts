import { NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppRoutes } from '../../../enums/app-routes/app-routes.enum';
import IThought from '../../../interfaces/thought';
import { ThinkComponent } from '../think/think.component';
import { MuralThinlService } from './service/mural-thinl.service';

@Component({
    selector: 'app-mural-think',
    imports: [RouterLink, ThinkComponent, NgFor, NgIf],
    templateUrl: './mural-think.component.html',
    styleUrl: './mural-think.component.css',
})
export class MuralThinkComponent implements OnInit {
    protected readonly redirectRoute = '/' + AppRoutes.CreateThink;
    protected thoughts: Array<IThought> = [];

    constructor(private readonly muralThinkService: MuralThinlService) {}

    ngOnInit(): void {
        this.muralThinkService.findThoughts().subscribe({
            next: (thoughtsFound) => {
                this.thoughts = thoughtsFound;
            },
            error: (error) => {
                console.log(error);
            },
        });
    }
}
