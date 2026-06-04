import { Component } from '@angular/core';
import { LucideAngularModule, CheckCircle, AlertTriangle } from 'lucide-angular';

@Component({
  selector: 'app-status-page',
  imports: [LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <div class="inline-flex items-center gap-2 mb-6">
              <span class="w-3 h-3 rounded-full bg-kiliwa-teal animate-pulse"></span>
              <span class="text-kiliwa-teal font-semibold text-sm">All Systems Operational</span>
            </div>
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              API Status
            </h1>
            <p class="text-white/60 text-lg">
              Real-time status of Kiliwa AI services and infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4">
        <div class="container-kiliwa">
          <div class="max-w-3xl mx-auto space-y-4">
            @for (service of services; track service.name) {
              <div
                class="glass-card p-5 flex items-center justify-between"
              >
                <div class="flex items-center gap-3">
                  <lucide-icon
                    [img]="CheckCircle"
                    [size]="20"
                    class="text-kiliwa-teal"
                  ></lucide-icon>
                  <div>
                    <div class="text-white font-medium text-sm">{{ service.name }}</div>
                    <div class="text-white/40 text-xs">{{ service.description }}</div>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-white/40 text-xs hidden sm:block">{{ service.uptime }}</span>
                  <span class="badge-teal !text-xs">Operational</span>
                </div>
              </div>
            }
          </div>

          <div class="max-w-3xl mx-auto mt-16">
            <h2 class="text-xl font-bold font-display text-white mb-6">Uptime — Last 90 Days</h2>
            <div class="glass-card p-6">
              <div class="flex items-end gap-[2px] h-16">
                @for (day of uptimeBars; track $index) {
                  <div
                    class="flex-1 rounded-sm bg-kiliwa-teal/80 transition-all hover:bg-kiliwa-teal"
                    [style.height.%]="day"
                  ></div>
                }
              </div>
              <div class="flex justify-between mt-3 text-white/30 text-xs">
                <span>90 days ago</span>
                <span>Today</span>
              </div>
            </div>
            <p class="text-white/40 text-sm mt-4 text-center">
              99.98% uptime over the last 90 days
            </p>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class StatusPage {
  readonly CheckCircle = CheckCircle;
  readonly AlertTriangle = AlertTriangle;

  readonly services = [
    { name: 'Speech API', description: 'Transcription and streaming endpoints', uptime: '99.99%' },
    { name: 'NLP API', description: 'Text analysis and classification', uptime: '99.98%' },
    {
      name: 'Translation API',
      description: 'Text and document translation',
      uptime: '99.99%',
    },
    { name: 'Authentication', description: 'API key management and OAuth', uptime: '100%' },
    { name: 'Dashboard', description: 'Developer console and analytics', uptime: '99.97%' },
    {
      name: 'Webhooks',
      description: 'Event delivery and callbacks',
      uptime: '99.99%',
    },
  ];

  readonly uptimeBars = Array.from({ length: 90 }, () => 95 + Math.random() * 5);
}
