import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteThinkComponent } from './delete-think.component';

describe('DeleteThinkComponent', () => {
  let component: DeleteThinkComponent;
  let fixture: ComponentFixture<DeleteThinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteThinkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteThinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
