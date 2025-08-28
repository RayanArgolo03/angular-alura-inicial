import { Component, inject } from '@angular/core';
import {
    FormControl,
    FormGroup,
    FormsModule,
    ReactiveFormsModule,
    Validators,
} from '@angular/forms';
import { CreateThinkService } from './services/create-think.service';
import { NgClass } from '@angular/common';
import IThought from '../../../interfaces/thought';

@Component({
    selector: 'app-create-think',
    templateUrl: './create-think.component.html',
    styleUrl: './create-think.component.css',
    imports: [FormsModule, ReactiveFormsModule, NgClass],
})
export class CreateThinkComponent {
    private readonly _createThinkService = inject(CreateThinkService);

    protected readonly form = new FormGroup({
        content: new FormControl('', [Validators.required]),
        author: new FormControl('', [Validators.required]),
        modelOption: new FormControl('', [Validators.required]),
    });

    constructor() {}

    protected get thought(): IThought {
        return {
            content: this.form.controls.content?.value ?? '',
            author: this.form.controls.author?.value ?? '',
            modelOption: this.form.controls.modelOption?.value ?? '',
        };
    }

    public getFormattedField(field: string): string {
        return this._createThinkService.getThoughtField(field);
    }

    public saveThought(): void {
        this._createThinkService.save(this.thought).subscribe({
            next: (thoughtSaved) => {
                console.log(thoughtSaved);
                alert('Thought saved!');
                this.clearForm();
            },
            error: (error) => {
                console.log(error);
            },
        });
    }

    public redirectToMural(): void {
        this._createThinkService.redirect(this.thought);
    }

    public clearForm(): void {
        this.form.reset();
    }

    public hasThought(): boolean {
        return this.form.valid;
    }
}
