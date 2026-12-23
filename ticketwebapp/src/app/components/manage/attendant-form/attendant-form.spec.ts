import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AttendantForm } from './attendant-form';

describe('AttendantForm', () => {
  let component: AttendantForm;
  let fixture: ComponentFixture<AttendantForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendantForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AttendantForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
