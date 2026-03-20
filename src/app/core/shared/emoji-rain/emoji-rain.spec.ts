import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmojiRain } from './emoji-rain';

describe('EmojiRain', () => {
  let component: EmojiRain;
  let fixture: ComponentFixture<EmojiRain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmojiRain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmojiRain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
