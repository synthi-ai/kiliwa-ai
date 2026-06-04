import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Globe,
  Lightbulb,
  Lock,
  Users,
  ArrowRight,
} from 'lucide-angular';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './about-page.html',
})
export class AboutPage {
  readonly ArrowRight = ArrowRight;

  readonly metrics = [
    { value: '50+', label: 'African Languages Supported' },
    { value: '15M+', label: 'API Calls / Day' },
    { value: '99.2%', label: 'Transcription Accuracy' },
    { value: '12', label: 'African Countries' },
  ];

  readonly team = [
    { name: 'Amara Diallo', role: 'CEO & Co-Founder', bio: 'Former ML researcher at Google DeepMind. PhD in Computational Linguistics from MIT.' },
    { name: 'Kwame Asante', role: 'CTO & Co-Founder', bio: 'Previously engineering lead at Meta AI. Expert in low-resource language modeling.' },
    { name: 'Fatima Okafor', role: 'VP of Research', bio: 'Published 30+ papers on African NLP. Co-organizer of Masakhane NLP.' },
    { name: 'Tendai Moyo', role: 'VP of Engineering', bio: 'Built scalable AI infrastructure at Stripe and AWS. Passionate about African tech.' },
    { name: 'Aisha Hassan', role: 'Head of Product', bio: 'Product leader with experience at Twilio and Shopify. Focused on developer experience.' },
    { name: 'Yemi Adeyemi', role: 'Head of Partnerships', bio: 'Former BD at Safaricom and MTN. Deep network across African telecoms and fintech.' },
  ];

  readonly values = [
    {
      title: 'Linguistic Diversity as Strength',
      description: 'We embrace the richness of Africa\'s 2,000+ languages. Our models are built to handle codeswitching, tonal variation, and dialectal diversity as core features.',
      icon: Globe,
    },
    {
      title: 'Research-Driven Innovation',
      description: 'Every product is built on peer-reviewed research. We publish openly, contribute to open-source projects, and collaborate with universities across the continent.',
      icon: Lightbulb,
    },
    {
      title: 'Data Sovereignty',
      description: 'African data stays in Africa. Our infrastructure spans multiple African regions with full compliance to local data protection laws including POPIA, NDPR, and the AU Convention.',
      icon: Lock,
    },
    {
      title: 'Community First',
      description: 'We invest in the African AI community through open datasets, research grants, internship programs, and partnerships with local universities and research labs.',
      icon: Users,
    },
  ];

  readonly milestones = [
    { year: '2021', event: 'Founded in Nairobi with a mission to build AI for African languages.' },
    { year: '2022', event: 'Launched Kiliwa Speech with support for 12 languages. Raised $4M seed round.' },
    { year: '2023', event: 'Expanded to 35 languages. Signed partnerships with MTN and Safaricom.' },
    { year: '2024', event: 'Launched Kiliwa Translate and NLP. Surpassed 10M daily API calls.' },
    { year: '2025', event: 'Raised Series A. Opened offices in Lagos, Cape Town, and Accra.' },
  ];
}
