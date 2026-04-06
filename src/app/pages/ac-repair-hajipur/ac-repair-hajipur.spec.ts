import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcRepairHajipur } from './ac-repair-hajipur';

describe('AcRepairHajipur', () => {
  let component: AcRepairHajipur;
  let fixture: ComponentFixture<AcRepairHajipur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcRepairHajipur],
    }).compileComponents();

    fixture = TestBed.createComponent(AcRepairHajipur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
