import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuralThinkComponent } from './mural-think.component';

describe('MuralThinkComponent', () => {
  let component: MuralThinkComponent;
  let fixture: ComponentFixture<MuralThinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuralThinkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuralThinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
