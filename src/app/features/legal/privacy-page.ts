import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy-page',
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10">
          <div class="max-w-3xl">
            <h1 class="text-4xl md:text-5xl font-bold font-display text-white mb-4">
              Privacy Policy
            </h1>
            <p class="text-white/40 text-sm">Last updated: June 1, 2025</p>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4">
        <div class="container-kiliwa">
          <div class="prose-kiliwa max-w-3xl">
            @for (section of sections; track section.title) {
              <div class="mb-12">
                <h2 class="text-xl font-bold font-display text-white mb-4">
                  {{ section.title }}
                </h2>
                @for (paragraph of section.content; track $index) {
                  <p class="text-white/50 text-sm leading-relaxed mb-4">{{ paragraph }}</p>
                }
              </div>
            }
          </div>
        </div>
      </section>
    </main>
  `,
})
export class PrivacyPage {
  readonly sections = [
    {
      title: '1. Information We Collect',
      content: [
        'We collect information you provide directly: account details (name, email, company), API usage data, and payment information. We do not store the content of your API requests (audio, text) beyond the time required to process them, unless you explicitly opt into data retention for model improvement.',
        'We automatically collect technical data: IP address, browser type, API request metadata (timestamps, endpoints, response codes), and aggregated usage statistics.',
      ],
    },
    {
      title: '2. How We Use Your Information',
      content: [
        'We use your information to: provide and maintain the Kiliwa AI services, process payments, send service-related communications, monitor API performance and reliability, enforce our terms of service, and comply with legal obligations.',
        'We do not sell your personal data. We do not use the content of your API requests to train our models unless you explicitly opt in to our data contribution program.',
      ],
    },
    {
      title: '3. Data Storage & Residency',
      content: [
        'By default, your data is processed and stored in our South African and Kenyan data centers. Enterprise customers can choose specific regions for data residency. All data is encrypted at rest (AES-256) and in transit (TLS 1.3).',
      ],
    },
    {
      title: '4. Data Sharing',
      content: [
        'We share data only with: infrastructure providers necessary to deliver our services (cloud hosting, payment processors), legal authorities when required by law, and third parties with your explicit consent. All sub-processors are contractually bound to equivalent data protection standards.',
      ],
    },
    {
      title: '5. Your Rights',
      content: [
        'You have the right to: access your personal data, correct inaccurate data, delete your data, export your data in a portable format, and withdraw consent for optional processing. We comply with POPIA (South Africa), NDPR (Nigeria), the Kenya Data Protection Act, GDPR (for EU users), and the African Union Convention on Cyber Security and Personal Data Protection.',
      ],
    },
    {
      title: '6. Contact',
      content: [
        'For privacy-related inquiries, contact our Data Protection Officer at privacy@kiliwa.ai. We respond to all requests within 30 days.',
      ],
    },
  ];
}
