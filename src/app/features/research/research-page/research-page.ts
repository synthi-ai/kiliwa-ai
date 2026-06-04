import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Database,
  GraduationCap,
} from 'lucide-angular';

@Component({
  selector: 'app-research-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './research-page.html',
})
export class ResearchPage {
  readonly ArrowRight = ArrowRight;
  readonly ExternalLink = ExternalLink;
  readonly BookOpen = BookOpen;
  readonly Database = Database;
  readonly GraduationCap = GraduationCap;

  readonly publications = [
    {
      title: 'KiliwaSTT: A Resource-Efficient Speech Model for 50 African Languages',
      authors: 'Diallo A., Asante K., Okafor F., et al.',
      venue: 'ACL 2025',
      year: 2025,
      tag: 'Speech',
      tagColor: 'teal',
      abstract:
        'We present KiliwaSTT, a family of speech recognition models that achieve state-of-the-art performance on African languages while requiring 4x less compute than comparable multilingual models.',
    },
    {
      title: 'Code-Switching in African Contact Centers: A Large-Scale Empirical Study',
      authors: 'Okafor F., Moyo T., Diallo A.',
      venue: 'EMNLP 2024',
      year: 2024,
      tag: 'NLP',
      tagColor: 'coral',
      abstract:
        'We analyze 50,000 hours of contact center audio across 8 African countries and find that 67% of conversations involve code-switching between at least 2 languages.',
    },
    {
      title: 'AfriTranslate: Neural Machine Translation for Low-Resource African Language Pairs',
      authors: 'Asante K., Hassan A., Okafor F.',
      venue: 'NAACL 2024',
      year: 2024,
      tag: 'Translation',
      tagColor: 'gold',
      abstract:
        'We introduce AfriTranslate, a translation model supporting 1,200+ African language pairs trained on a new dataset of 2.3M parallel sentences curated in partnership with 15 African universities.',
    },
    {
      title: 'Benchmarking NER Systems on African Languages: Challenges and Baselines',
      authors: 'Adeyemi Y., Okafor F., Diallo A.',
      venue: 'AfricaNLP Workshop @ ICLR 2024',
      year: 2024,
      tag: 'NLP',
      tagColor: 'coral',
      abstract:
        'We release KiliwaNER, a named entity recognition benchmark covering 20 African languages with 150K+ manually annotated sentences across news, social media, and legal domains.',
    },
    {
      title: 'Tonal Language ASR: Incorporating Pitch Features for Yoruba and Igbo',
      authors: 'Moyo T., Asante K.',
      venue: 'Interspeech 2023',
      year: 2023,
      tag: 'Speech',
      tagColor: 'teal',
      abstract:
        'We demonstrate that explicit pitch modeling improves word error rate by 18% on tonal African languages compared to standard acoustic features.',
    },
    {
      title: 'Data Sovereignty in African AI: A Framework for Ethical Data Collection',
      authors: 'Diallo A., Hassan A.',
      venue: 'FAccT 2023',
      year: 2023,
      tag: 'Ethics',
      tagColor: 'gold',
      abstract:
        'We propose a framework for ethical AI data collection in Africa that centers community consent, benefit-sharing, and compliance with emerging continental data protection regulations.',
    },
  ];

  readonly datasets = [
    {
      name: 'KiliwaVoice-50',
      description: 'Open speech dataset with 10,000+ hours across 50 African languages. Community-contributed and quality-verified.',
      size: '10,000+ hours',
      languages: '50 languages',
    },
    {
      name: 'KiliwaNER',
      description: 'Named entity recognition benchmark for 20 African languages. News, social media, and legal domains.',
      size: '150K+ sentences',
      languages: '20 languages',
    },
    {
      name: 'AfriParallel',
      description: 'Parallel translation corpus for African language pairs. Curated with 15 African universities.',
      size: '2.3M sentence pairs',
      languages: '45 languages',
    },
  ];
}
