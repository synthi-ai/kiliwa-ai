import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 bg-kiliwa-navy">
      <div class="text-8xl font-bold font-display text-gradient mb-4">404</div>
      <h1 class="text-2xl font-bold font-display text-white mb-4">Page Not Found</h1>
      <p class="text-white/60 text-lg mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
      <a routerLink="/" class="btn-primary no-underline">
        Back to Home
        <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
      </a>
    </div>
  `,
})
export class NotFoundPage {
  readonly ArrowRight = ArrowRight;
}
