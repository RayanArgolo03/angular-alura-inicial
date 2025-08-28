import { Component, inject, Input } from '@angular/core';
import IThought from '../../../interfaces/thought';
import { ThinkService } from './service/think.service';
import { NgClass } from '@angular/common';
import { DeleteThinkComponent } from '../delete-think/delete-think.component';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-think',
    templateUrl: './think.component.html',
    styleUrl: './think.component.css',
    imports: [NgClass, DeleteThinkComponent, NgIf],
})
export class ThinkComponent {
    private readonly _thinkService: ThinkService = inject(ThinkService);

    protected showDeleteComponent: boolean = false;

    @Input() public think: IThought = {
        id: 1,
        content: '',
        author: '',
        modelOption: '',
    };

    constructor() {}

    public setClassThinkComponent(): string {
        const content = this.think.content;
        return this._thinkService.setClass(content);
    }
}
