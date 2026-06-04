import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check } from 'lucide-angular';

@Component({
  selector: 'app-compliance-page',
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              Compliance
            </h1>
            <p class="text-white/60 text-lg">
              Kiliwa AI is built to meet the data protection and privacy requirements of every
              African market we serve.
            </p>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 kiliwa-wax-bg">
        <div class="container-kiliwa relative z-10">
          <div class="max-w-4xl mx-auto space-y-6">
            @for (reg of regulations; track reg.name) {
              <div class="glass-card p-8">
                <div class="flex flex-col md:flex-row md:items-start gap-6">
                  <div class="flex-1">
                    <div class="flex items-center gap-3 mb-3">
                      <h2 class="text-xl font-bold font-display text-white">{{ reg.name }}</h2>
                      <span class="badge-teal !text-xs">Compliant</span>
                    </div>
                    <p class="text-white/40 text-sm mb-1">{{ reg.fullName }}</p>
                    <p class="text-white/50 text-sm leading-relaxed mt-3">{{ reg.description }}</p>
                  </div>
                  <div class="md:w-64 flex-shrink-0">
                    <h4 class="text-white/40 text-xs uppercase tracking-widest mb-3">
                      Key Measures
                    </h4>
                    <ul class="space-y-2">
                      @for (measure of reg.measures; track measure) {
                        <li class="flex items-start gap-2 text-xs text-white/60">
                          <lucide-icon
                            [img]="Check"
                            [size]="14"
                            class="text-kiliwa-teal flex-shrink-0 mt-0.5"
                          ></lucide-icon>
                          {{ measure }}
                        </li>
                      }
                    </ul>
                  </div>
                </div>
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
              Need Compliance Documentation?
            </h2>
            <p class="text-white/60 text-lg mb-10">
              We provide DPIAs, sub-processor lists, and data processing agreements for
              enterprise customers.
            </p>
            <a routerLink="/demo" class="btn-primary">
              Contact Our Team
              <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
            </a>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class CompliancePage {
  readonly ArrowRight = ArrowRight;
  readonly Check = Check;

  readonly regulations = [
    {
      name: 'POPIA',
      fullName: 'Protection of Personal Information Act — South Africa',
      description:
        'Full compliance with POPIA including lawful processing, purpose limitation, data minimization, and cross-border transfer safeguards via our Cape Town data center.',
      measures: [
        'Consent management',
        'Data subject access requests',
        'SA data residency option',
        'Information Officer appointed',
      ],
    },
    {
      name: 'NDPR',
      fullName: 'Nigeria Data Protection Regulation',
      description:
        'Adherence to NDPR requirements for data processing, storage, and transfer. Annual data protection audits conducted by certified auditors.',
      measures: [
        'Data Protection Officer',
        'Annual NDPR audit',
        'Nigerian hosting available',
        'Breach notification (72h)',
      ],
    },
    {
      name: 'Kenya DPA',
      fullName: 'Data Protection Act 2019 — Kenya',
      description:
        'Registration with the Office of the Data Protection Commissioner. Data processed in our Nairobi data center with full act compliance.',
      measures: [
        'ODPC registration',
        'Nairobi data center',
        'DPIA for high-risk processing',
        'Transfer impact assessments',
      ],
    },
    {
      name: 'GDPR',
      fullName: 'General Data Protection Regulation — European Union',
      description:
        'For customers processing EU personal data. Standard contractual clauses and data processing agreements available.',
      measures: [
        'SCCs for data transfers',
        'DPA available',
        'Art. 28 processor obligations',
        'Right to erasure (Art. 17)',
      ],
    },
    {
      name: 'AU Convention',
      fullName: 'African Union Convention on Cyber Security and Personal Data Protection',
      description:
        'Alignment with the Malabo Convention principles for cross-border data protection harmonization across the continent.',
      measures: [
        'Pan-African data principles',
        'Cross-border transfer framework',
        'Continental interoperability',
        'Sovereignty-first architecture',
      ],
    },
  ];
}
