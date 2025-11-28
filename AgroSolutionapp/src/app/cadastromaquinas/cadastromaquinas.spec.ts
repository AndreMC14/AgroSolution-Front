import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cadastromaquinas } from './cadastromaquinas';

describe('Cadastromaquinas', () => {
  let component: Cadastromaquinas;
  let fixture: ComponentFixture<Cadastromaquinas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastromaquinas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cadastromaquinas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
