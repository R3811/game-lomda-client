import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformationForParentsComponent } from './information-for-parents.component';

describe('InformationForParentsComponent', () => {
  let component: InformationForParentsComponent;
  let fixture: ComponentFixture<InformationForParentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformationForParentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformationForParentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
