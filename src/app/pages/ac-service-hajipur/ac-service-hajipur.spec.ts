import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcServiceHajipur } from './ac-service-hajipur';

describe('AcServiceHajipur', () => {
  let component: AcServiceHajipur;
  let fixture: ComponentFixture<AcServiceHajipur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcServiceHajipur],
    }).compileComponents();

    fixture = TestBed.createComponent(AcServiceHajipur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
