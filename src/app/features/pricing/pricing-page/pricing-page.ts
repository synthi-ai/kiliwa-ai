import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check, Minus } from 'lucide-angular';

@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './pricing-page.html',
})
export class PricingPage {
  readonly ArrowRight = ArrowRight;
  readonly Check = Check;
  readonly Minus = Minus;

  readonly plans = [
    {
      name: 'Explorer',
      description: 'For developers and prototyping',
      price: 'Free',
      period: '',
      cta: 'Start Building',
      ctaClass: 'btn-secondary',
      highlight: false,
      features: [
        '60 min speech transcription / month',
        '10,000 NLP API calls / month',
        '500,000 translation characters / month',
        '2 concurrent requests',
        'Community support',
        'Standard models',
      ],
    },
    {
      name: 'Pro',
      description: 'For startups and growing teams',
      price: '$99',
      period: '/ month',
      cta: 'Start Free Trial',
      ctaClass: 'btn-primary',
      highlight: true,
      features: [
        '20 hours speech transcription / month',
        '500,000 NLP API calls / month',
        '5M translation characters / month',
        '20 concurrent requests',
        'Priority email support',
        'Custom vocabulary',
        'Speaker diarization',
        'Webhook callbacks',
      ],
    },
    {
      name: 'Enterprise',
      description: 'For large-scale deployments',
      price: 'Custom',
      period: '',
      cta: 'Contact Sales',
      ctaClass: 'btn-teal',
      highlight: false,
      features: [
        'Unlimited transcription',
        'Unlimited NLP & translation',
        'Unlimited concurrency',
        'Dedicated account manager',
        '99.99% SLA guarantee',
        'Custom model training',
        'On-premise deployment option',
        'African data residency',
        'SOC 2 & POPIA compliance',
      ],
    },
  ];

  readonly faqs = [
    {
      question: 'Can I switch plans at any time?',
      answer:
        'Yes. You can upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle. Unused credits do not roll over.',
    },
    {
      question: 'Do you offer discounts for African startups?',
      answer:
        'Yes. We offer 50% off Pro plans for startups registered in Africa with less than $1M in funding. Contact us with your details to apply.',
    },
    {
      question: 'What happens when I exceed my quota?',
      answer:
        'We will notify you at 80% and 100% usage. Beyond your quota, requests are rate-limited rather than billed overage. You can upgrade anytime to increase limits.',
    },
    {
      question: 'Is there a commitment or contract?',
      answer:
        'Explorer and Pro plans are month-to-month with no commitment. Enterprise plans are typically annual with custom terms negotiated with your team.',
    },
    {
      question: 'Where is my data processed?',
      answer:
        'By default, data is processed in our South African and Kenyan data centers. Enterprise customers can choose specific regions for data residency compliance.',
    },
  ];
}
