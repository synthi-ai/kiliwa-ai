import { Component } from '@angular/core';
import { LucideAngularModule, ArrowRight, Calendar, Check } from 'lucide-angular';

@Component({
  selector: 'app-demo-page',
  imports: [LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy flex items-center py-32 px-4">
      <div class="absolute inset-0 hero-gradient"></div>
      <div class="container-kiliwa relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div>
            <span class="badge-teal mb-6 inline-flex">Enterprise</span>
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              See Kiliwa AI <span class="text-gradient">in Action</span>
            </h1>
            <p class="text-white/60 text-lg leading-relaxed mb-8">
              Get a personalized walkthrough of our Speech, NLP, and Translation APIs. Our team
              will show you how Kiliwa AI fits your specific use case.
            </p>
            <ul class="space-y-4">
              @for (item of expectations; track item) {
                <li class="flex items-center gap-3 text-white/70 text-sm">
                  <lucide-icon
                    [img]="Check"
                    [size]="16"
                    class="text-kiliwa-teal flex-shrink-0"
                  ></lucide-icon>
                  {{ item }}
                </li>
              }
            </ul>
          </div>

          <div class="glass-card p-8 lg:p-10">
            <div class="flex items-center gap-3 mb-6">
              <lucide-icon [img]="Calendar" [size]="20" class="text-kiliwa-teal"></lucide-icon>
              <h2 class="text-2xl font-bold font-display text-white">Book a Demo</h2>
            </div>
            <form class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="demo-name" class="text-white/60 text-sm block mb-2">Full name</label>
                  <input
                    id="demo-name"
                    type="text"
                    class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                    placeholder="Kwame Asante"
                  />
                </div>
                <div>
                  <label for="demo-email" class="text-white/60 text-sm block mb-2"
                    >Work email</label
                  >
                  <input
                    id="demo-email"
                    type="email"
                    class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                    placeholder="kwame&#64;company.com"
                  />
                </div>
              </div>
              <div>
                <label for="demo-company" class="text-white/60 text-sm block mb-2">Company</label>
                <input
                  id="demo-company"
                  type="text"
                  class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors"
                  placeholder="Your company name"
                />
              </div>
              <div>
                <label for="demo-product" class="text-white/60 text-sm block mb-2"
                  >Product interest</label
                >
                <select
                  id="demo-product"
                  class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-kiliwa-teal transition-colors"
                >
                  <option value="" class="bg-kiliwa-navy">Select a product</option>
                  <option value="speech" class="bg-kiliwa-navy">Kiliwa Speech</option>
                  <option value="nlp" class="bg-kiliwa-navy">Kiliwa NLP</option>
                  <option value="translate" class="bg-kiliwa-navy">Kiliwa Translate</option>
                  <option value="enterprise" class="bg-kiliwa-navy">Enterprise (all products)</option>
                </select>
              </div>
              <div>
                <label for="demo-message" class="text-white/60 text-sm block mb-2"
                  >Tell us about your use case</label
                >
                <textarea
                  id="demo-message"
                  rows="3"
                  class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-kiliwa-teal transition-colors resize-none"
                  placeholder="What problem are you trying to solve?"
                ></textarea>
              </div>
              <button type="submit" class="btn-primary w-full justify-center">
                Request Demo
                <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class DemoPage {
  readonly ArrowRight = ArrowRight;
  readonly Calendar = Calendar;
  readonly Check = Check;

  readonly expectations = [
    '30-minute personalized walkthrough',
    'Live demo with your use case',
    'Custom pricing and deployment options',
    'Technical Q&A with our engineering team',
  ];
}
