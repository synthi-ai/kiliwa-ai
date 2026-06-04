import { Component } from '@angular/core';
import {
  LucideAngularModule,
  ArrowRight,
  Shield,
  Lock,
  Server,
  Eye,
  FileCheck,
  Key,
} from 'lucide-angular';

@Component({
  selector: 'app-security-page',
  imports: [LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              Security at <span class="text-gradient-teal">Kiliwa AI</span>
            </h1>
            <p class="text-white/60 text-lg">
              Enterprise-grade security built into every layer of our platform. Your data is
              encrypted, isolated, and stays on the African continent.
            </p>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 kiliwa-wax-bg">
        <div class="container-kiliwa relative z-10">
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            @for (feature of features; track feature.title) {
              <div class="glass-card p-8 group">
                <div
                  class="w-12 h-12 rounded-xl bg-kiliwa-teal/10 flex items-center justify-center mb-5"
                >
                  <lucide-icon
                    [img]="feature.icon"
                    [size]="24"
                    class="text-kiliwa-teal"
                  ></lucide-icon>
                </div>
                <h3 class="text-lg font-bold font-display text-white mb-3">
                  {{ feature.title }}
                </h3>
                <p class="text-white/50 text-sm leading-relaxed">{{ feature.description }}</p>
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
              Have a Security Concern?
            </h2>
            <p class="text-white/60 text-lg mb-10">
              Report vulnerabilities responsibly. We respond within 24 hours and operate a bug
              bounty program for qualified researchers.
            </p>
            <a href="mailto:security&#64;kiliwa.ai" class="btn-primary">
              Contact Security Team
              <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
            </a>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class SecurityPage {
  readonly ArrowRight = ArrowRight;

  readonly features = [
    {
      title: 'Encryption Everywhere',
      description:
        'All data encrypted in transit (TLS 1.3) and at rest (AES-256). API keys are hashed and never stored in plaintext.',
      icon: Lock,
    },
    {
      title: 'African Data Residency',
      description:
        'Data processed and stored in South African and Kenyan data centers. Enterprise customers can pin to specific regions.',
      icon: Server,
    },
    {
      title: 'SOC 2 Type II',
      description:
        'Independently audited security controls covering availability, confidentiality, and processing integrity.',
      icon: Shield,
    },
    {
      title: 'Zero Data Retention',
      description:
        'API request content (audio, text) is deleted after processing by default. No content is used for model training without explicit opt-in.',
      icon: Eye,
    },
    {
      title: 'Regulatory Compliance',
      description:
        'Full compliance with POPIA, NDPR, Kenya DPA, GDPR, and the AU Convention on Cyber Security and Personal Data Protection.',
      icon: FileCheck,
    },
    {
      title: 'Access Controls',
      description:
        'Role-based access control, API key scoping, IP allowlisting, and audit logs for all administrative actions.',
      icon: Key,
    },
  ];
}
