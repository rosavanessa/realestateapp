import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClistingComponent } from './clisting.component';

describe('ClistingComponent', () => {
  let component: ClistingComponent;
  let fixture: ComponentFixture<ClistingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClistingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClistingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
