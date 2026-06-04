import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  Phone,
  Landmark,
  HeartPulse,
  ShoppingCart,
  Radio,
  Scale,
} from 'lucide-angular';

@Component({
  selector: 'app-solutions-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './solutions-page.html',
})
export class SolutionsPage {
  readonly ArrowRight = ArrowRight;

  readonly industries = [
    {
      title: 'Contact Centers',
      description:
        'Transcribe and analyze 100% of calls in local languages. Automate quality assurance, extract customer insights, and reduce average handling time by up to 35%.',
      icon: Phone,
      color: 'teal',
      metrics: ['35% faster call resolution', '100% call coverage', '12 languages live'],
    },
    {
      title: 'Financial Services',
      description:
        'KYC voice verification, multilingual chatbots, and sentiment analysis for customer feedback. Serve customers in their preferred language across mobile money, banking, and insurance.',
      icon: Landmark,
      color: 'coral',
      metrics: ['40% more onboarding completions', 'POPIA & NDPR compliant', 'Voice biometrics ready'],
    },
    {
      title: 'Healthcare',
      description:
        'Clinical note transcription, patient communication in local languages, and medical entity extraction. Improve care quality in resource-constrained settings.',
      icon: HeartPulse,
      color: 'gold',
      metrics: ['3x faster documentation', 'Medical vocabulary support', 'Offline-capable'],
    },
    {
      title: 'E-Commerce & Retail',
      description:
        'Voice search in African languages, product review analysis, and multilingual customer support automation for pan-African marketplaces.',
      icon: ShoppingCart,
      color: 'teal',
      metrics: ['Voice-first commerce', 'Review sentiment analysis', 'Multi-market support'],
    },
    {
      title: 'Telecommunications',
      description:
        'IVR systems that understand local languages, churn prediction from call transcripts, and automated network of voice-based services for feature phone users.',
      icon: Radio,
      color: 'coral',
      metrics: ['USSD & IVR integration', 'Churn prediction', 'Feature phone support'],
    },
    {
      title: 'Government & Legal',
      description:
        'Court transcription in local languages, multilingual citizen services, and document translation for cross-border legal proceedings.',
      icon: Scale,
      color: 'gold',
      metrics: ['Court-grade accuracy', 'Document translation', 'Secure on-premise option'],
    },
  ];

  readonly partners = [
    'MTN', 'Safaricom', 'Access Bank', 'Flutterwave', 'Interswitch', 'Equity Bank',
  ];

  readonly deploymentOptions = [
    {
      title: 'Cloud API',
      description: 'Fastest path to production. Multi-region African infrastructure with 99.99% uptime SLA.',
    },
    {
      title: 'Private Cloud',
      description: 'Dedicated infrastructure in your preferred African region. Full data isolation and custom scaling.',
    },
    {
      title: 'On-Premise',
      description: 'Deploy Kiliwa models on your own infrastructure. Air-gapped environments supported.',
    },
  ];
}
