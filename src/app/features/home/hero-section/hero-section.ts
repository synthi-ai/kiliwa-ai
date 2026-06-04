import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, CirclePlay, Languages, Zap } from 'lucide-angular';
import { HeroBackgroundComponent } from '../hero-background/hero-background';

@Component({
  selector: 'app-hero-section',
  imports: [HeroBackgroundComponent, RouterLink, LucideAngularModule],
  templateUrl: './hero-section.html',
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  typedText = signal('');
  currentLangIndex = signal(0);

  readonly ArrowRight = ArrowRight;
  readonly CirclePlay = CirclePlay;
  readonly Languages = Languages;
  readonly Zap = Zap;

  readonly languages = [
    { name: 'Swahili', text: 'Habari, ninaweza kusaidia?', confidence: 96.2 },
    { name: 'Yoruba', text: 'Bawo ni, mo le ran yin lowo?', confidence: 94.8 },
    { name: 'Wolof', text: 'Nanga def, man naa la dimbalé?', confidence: 93.5 },
    { name: 'Amharic', text: 'ሰላም፣ ልረዳዎ እችላለሁ?', confidence: 95.1 },
    { name: 'Zulu', text: 'Sawubona, ngingakusiza?', confidence: 97.3 },
  ];

  readonly stats = [
    { value: '50+', label: 'African Languages' },
    { value: '99.2%', label: 'Accuracy Rate' },
    { value: '< 200ms', label: 'Latency' },
    { value: '15M+', label: 'API Calls / Day' },
  ];

  private typeInterval: ReturnType<typeof setInterval> | null = null;
  private langInterval: ReturnType<typeof setInterval> | null = null;
  private charIndex = 0;

  ngOnInit(): void {
    this.startTyping();
    this.langInterval = setInterval(() => {
      this.currentLangIndex.update(i => (i + 1) % this.languages.length);
      this.charIndex = 0;
      this.typedText.set('');
      this.startTyping();
    }, 4000);
  }

  ngOnDestroy(): void {
    if (this.typeInterval) clearInterval(this.typeInterval);
    if (this.langInterval) clearInterval(this.langInterval);
  }

  get currentLang() {
    return this.languages[this.currentLangIndex()];
  }

  private startTyping(): void {
    if (this.typeInterval) clearInterval(this.typeInterval);
    const text = this.languages[this.currentLangIndex()].text;
    this.typeInterval = setInterval(() => {
      if (this.charIndex < text.length) {
        this.typedText.set(text.substring(0, this.charIndex + 1));
        this.charIndex++;
      } else {
        if (this.typeInterval) clearInterval(this.typeInterval);
      }
    }, 50);
  }
}
