import { Component, OnInit } from '@angular/core';
import { ThinkService } from '../think/service/think.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-delete-think',
    imports: [],
    templateUrl: './delete-think.component.html',
    styleUrl: './delete-think.component.css',
})
export class DeleteThinkComponent implements OnInit {
    private thinkId!: number;

    constructor(
        private readonly thinkService: ThinkService,
        private readonly router: Router,
        private readonly activatedRoute: ActivatedRoute
    ) {}

    ngOnInit(): void {
        this.thinkId = parseInt(
            this.activatedRoute.snapshot.paramMap.get('id')!
        );
    }

    public cancelDelete(): void {}

    public deleteThink(): void {
        this.thinkService.delete(this.thinkId);
    }
}
