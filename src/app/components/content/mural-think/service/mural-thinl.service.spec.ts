import { TestBed } from '@angular/core/testing';

import { MuralThinlService } from './mural-thinl.service';

describe('MuralThinlService', () => {
  let service: MuralThinlService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MuralThinlService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
