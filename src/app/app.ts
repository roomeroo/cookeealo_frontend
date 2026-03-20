import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartaPrueba } from "./core/shared/carta-prueba/carta-prueba";
import { EmojiRain } from "./core/shared/emoji-rain/emoji-rain";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CartaPrueba, EmojiRain],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cookeealo');
}
