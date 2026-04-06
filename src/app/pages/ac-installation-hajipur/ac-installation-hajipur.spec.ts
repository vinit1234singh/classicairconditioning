import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcInstallationHajipur } from './ac-installation-hajipur';

describe('AcInstallationHajipur', () => {
  let component: AcInstallationHajipur;
  let fixture: ComponentFixture<AcInstallationHajipur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcInstallationHajipur],
    }).compileComponents();

    fixture = TestBed.createComponent(AcInstallationHajipur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
