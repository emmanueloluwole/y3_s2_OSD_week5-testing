import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { Testservice } from './testservice';
import { FormsModule } from '@angular/forms';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let service: Testservice;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    service = TestBed.inject(Testservice);
  });

  // it('should call service.fullName when submit is clicked', () => {
  //   service.fullName = jasmine.createSpy().and.returnValue('Doe, John');

  //   component.firstname = 'John';
  //   component.lastname = 'Doe';
  //   component.submit();

  //   expect(service.fullName).toHaveBeenCalledWith('John', 'Doe');
  // });

  it('should display "lastname, firstname" in the template', () => {
    component.firstname = 'John';
    component.lastname = 'Doe';
    component.submit();

    fixture.detectChanges();

    const p = fixture.nativeElement.querySelector('p');
    expect(p.textContent).toContain('Doe, John');
  });
});
