import { TestBed } from '@angular/core/testing';

import { Testservice } from './testservice';

describe('Testservice', () => {
  let service: Testservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Testservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
  it('should return "lastname, firstname"', () => {
    expect(service.fullName('John', 'Doe')).toBe('Doe, John');
  });

  it('compute should return same number if > 0', () => {
    expect(service.compute(5)).toBe(5);
  });

  it('compute should return 0 if number < 0', () => {
    expect(service.compute(-10)).toBe(0);
  });

  it('compute should return 0 if number = 0', () => {
    expect(service.compute(0)).toBe(0);
  });
});

