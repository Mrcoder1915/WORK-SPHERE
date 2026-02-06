import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GenerateReportPage } from './generate-report.page';

describe('GenerateReportPage', () => {
  let component: GenerateReportPage;
  let fixture: ComponentFixture<GenerateReportPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GenerateReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
