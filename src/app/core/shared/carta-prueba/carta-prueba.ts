import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-carta-prueba',
  imports: [
      ButtonModule,
      CardModule
    ],
  templateUrl: './carta-prueba.html',
})
export class CartaPrueba {

}
