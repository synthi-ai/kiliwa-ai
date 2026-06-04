import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check } from 'lucide-angular';

@Component({
  selector: 'app-signup-page',
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy flex items-center py-32 px-4">
      <div class="absolute inset-0 hero-gradient"></div>
      <div class="container-kiliwa relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div>
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              Start Building with <span class="text-gradient">Kiliwa AI</span>
            </h1>
            <p class="text-white/60 text-lg leading-relaxed mb-8">
              Get instant access to our Speech, NLP, and Translation APIs. Free tier included —
              no credit card required.
            </p>
            <ul class="space-y-4">
              @for (benefit of benefits; track benefit) {
                <li class="flex items-center gap-3 text-white/70 text-sm">
                  <lucide-icon
                    [img]="Check"
                    [size]="16"
                    class="text-kiliwa-teal flex-shrink-0"
                  ></lucide-icon>
                  {{ benefit }}
                </li>
              }
            </ul>
          </div>

          <div class="glass-card p-8 lg:p-10">
            <h2 class="text-2xl font-bold font-display text-white mb-6">Create your account</h2>
            <form class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="first-name" class="text-white/60 text-sm block mb-2"
                    >First name</label
                  >
                  <input
                    id="first-name"
                    type="text"
                    class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                    placeholder="Amara"
                  />
                </div>
                <div>
                  <label for="last-name" class="text-white/60 text-sm block mb-2">Last name</label>
                  <input
                    id="last-name"
                    type="text"
                    class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                    placeholder="Diallo"
                  />
                </div>
              </div>
              <div>
                <label for="email" class="text-white/60 text-sm block mb-2">Work email</label>
                <input
                  id="email"
                  type="email"
                  class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                  placeholder="amara&#64;company.com"
                />
              </div>
              <div>
                <label for="password" class="text-white/60 text-sm block mb-2">Password</label>
                <input
                  id="password"
                  type="password"
                  class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                  placeholder="8+ characters"
                />
              </div>
              <button type="submit" class="btn-primary w-full justify-center">
                Create Account
                <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
              </button>
              <p class="text-white/30 text-xs text-center">
                By signing up, you agree to our
                <a routerLink="/terms" class="text-white/50 underline">Terms</a> and
                <a routerLink="/privacy" class="text-white/50 underline">Privacy Policy</a>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class SignupPage {
  readonly ArrowRight = ArrowRight;
  readonly Check = Check;

  readonly benefits = [
    '60 minutes free speech transcription / month',
    '10,000 NLP API calls / month',
    '500,000 translation characters / month',
    'Full API access — no feature restrictions',
    'Python, Node.js, and Go SDKs',
  ];
}
