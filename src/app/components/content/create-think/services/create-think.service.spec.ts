import { TestBed } from '@angular/core/testing';

import { CreateThinkService } from './create-think.service';

describe('CreateThinkServiceService', () => {
    let service: CreateThinkService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(CreateThinkService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
