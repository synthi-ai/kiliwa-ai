import { Component } from '@angular/core';
import {
  LucideAngularModule,
  ArrowRight,
  MapPin,
  Briefcase,
} from 'lucide-angular';

@Component({
  selector: 'app-careers-page',
  imports: [LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-6"
            >
              Build the Future of <span class="text-gradient">African AI</span>
            </h1>
            <p class="text-white/60 text-lg md:text-xl leading-relaxed">
              Join a team of researchers and engineers working on language AI that serves
              over a billion people across the African continent.
            </p>
          </div>
        </div>
      </section>

      <section class="relative py-16 px-4 border-y border-white/5">
        <div class="container-kiliwa">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            @for (perk of perks; track perk.label) {
              <div class="text-center">
                <div class="text-2xl font-bold font-display text-white mb-1">{{ perk.value }}</div>
                <div class="text-white/50 text-sm">{{ perk.label }}</div>
              </div>
            }
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 kiliwa-wax-bg">
        <div class="container-kiliwa relative z-10">
          <h2 class="text-3xl font-bold font-display text-white mb-12">Open Positions</h2>
          <div class="space-y-4 max-w-4xl">
            @for (role of roles; track role.title) {
              <div class="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                <div>
                  <h3 class="text-white font-semibold font-display text-lg mb-1">
                    {{ role.title }}
                  </h3>
                  <div class="flex flex-wrap items-center gap-4 text-sm text-white/50">
                    <span class="flex items-center gap-1.5">
                      <lucide-icon
                        [img]="Briefcase"
                        [size]="14"
                        class="text-white/40"
                      ></lucide-icon>
                      {{ role.department }}
                    </span>
                    <span class="flex items-center gap-1.5">
                      <lucide-icon
                        [img]="MapPin"
                        [size]="14"
                        class="text-white/40"
                      ></lucide-icon>
                      {{ role.location }}
                    </span>
                    <span class="badge-{{ role.badgeColor }} !text-xs">{{ role.type }}</span>
                  </div>
                </div>
                <a
                  href="mailto:careers&#64;kiliwa.ai?subject={{ role.title }}"
                  class="text-kiliwa-teal text-sm font-medium inline-flex items-center gap-2 flex-shrink-0 group-hover:gap-3 transition-all"
                >
                  Apply
                  <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
                </a>
              </div>
            }
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-2xl mx-auto">
            <div class="kente-divider max-w-xs mx-auto mb-10 rounded-full"></div>
            <h2 class="text-3xl font-bold font-display text-white mb-6">
              Don't See Your Role?
            </h2>
            <p class="text-white/60 text-lg mb-10">
              We're always looking for exceptional talent. Send us your CV and tell us how you'd
              contribute to Kiliwa AI.
            </p>
            <a
              href="mailto:careers&#64;kiliwa.ai"
              class="btn-primary"
            >
              Send Open Application
              <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
            </a>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class CareersPage {
  readonly ArrowRight = ArrowRight;
  readonly MapPin = MapPin;
  readonly Briefcase = Briefcase;

  readonly perks = [
    { value: '4', label: 'Offices in Africa' },
    { value: 'Remote', label: 'Flexible Work' },
    { value: '25', label: 'Days PTO' },
    { value: 'Equity', label: 'For All Employees' },
  ];

  readonly roles = [
    {
      title: 'Senior ML Engineer — Speech',
      department: 'Research',
      location: 'Nairobi / Remote',
      type: 'Full-Time',
      badgeColor: 'teal',
    },
    {
      title: 'NLP Research Scientist',
      department: 'Research',
      location: 'Lagos / Remote',
      type: 'Full-Time',
      badgeColor: 'teal',
    },
    {
      title: 'Backend Engineer (Go/Python)',
      department: 'Engineering',
      location: 'Cape Town / Remote',
      type: 'Full-Time',
      badgeColor: 'teal',
    },
    {
      title: 'Frontend Engineer (Angular)',
      department: 'Engineering',
      location: 'Accra / Remote',
      type: 'Full-Time',
      badgeColor: 'teal',
    },
    {
      title: 'Developer Advocate',
      department: 'Developer Relations',
      location: 'Remote (Africa)',
      type: 'Full-Time',
      badgeColor: 'teal',
    },
    {
      title: 'Linguistic Data Annotator — Yoruba',
      department: 'Data',
      location: 'Lagos',
      type: 'Contract',
      badgeColor: 'gold',
    },
    {
      title: 'Linguistic Data Annotator — Swahili',
      department: 'Data',
      location: 'Nairobi',
      type: 'Contract',
      badgeColor: 'gold',
    },
  ];
}
