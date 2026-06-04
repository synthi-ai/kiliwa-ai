import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Users,
  Newspaper,
  PenLine,
  ArrowRight,
} from 'lucide-angular';

@Component({
  selector: 'app-customer-journey',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './customer-journey.html',
})
export class CustomerJourneyComponent {
  readonly ArrowRight = ArrowRight;

  readonly approaches = [
    {
      number: '01',
      title: 'Resource-Efficient Architecture',
      description: 'Our constraint-driven design philosophy delivers high accuracy with lower compute costs — making enterprise AI viable across African markets.',
    },
    {
      number: '02',
      title: 'Linguistic Diversity First',
      description: 'We build models that embrace codeswitching, tonal variation, and dialectal diversity as features, not edge cases.',
    },
    {
      number: '03',
      title: 'African Data Sovereignty',
      description: 'Data stays on the continent. Our infrastructure spans multiple African regions with full compliance to local data protection laws.',
    },
  ];

  readonly ecosystemItems = [
    {
      icon: Users,
      title: 'Our Team',
      description: 'Researchers and engineers from across Africa and the diaspora, united in building AI that serves the continent.',
      link: '/about',
      linkText: 'Meet the team',
    },
    {
      icon: Newspaper,
      title: 'Research',
      description: 'Published work on low-resource language modeling, African speech recognition, and efficient AI architectures.',
      link: '/research',
      linkText: 'Read our papers',
    },
    {
      icon: PenLine,
      title: 'Blog',
      description: 'Insights on African AI, product updates, technical deep-dives, and community stories.',
      link: '/blog',
      linkText: 'Read the blog',
    },
  ];
}
