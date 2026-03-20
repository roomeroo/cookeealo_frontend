import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartaPrueba } from './carta-prueba';

describe('CartaPrueba', () => {
  let component: CartaPrueba;
  let fixture: ComponentFixture<CartaPrueba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartaPrueba]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartaPrueba);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
