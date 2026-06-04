import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Mic,
  Languages,
  FileText,
  RefreshCw,
  Zap,
  ArrowRight,
} from 'lucide-angular';

@Component({
  selector: 'app-property-grid',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './property-grid.html',
})
export class PropertyGridComponent {
  readonly ArrowRight = ArrowRight;

  readonly products = [
    {
      badge: 'STT',
      badgeClass: 'badge-teal',
      title: 'Kiliwa Speech',
      subtitle: 'Speech-to-Text',
      description: 'High-accuracy speech-to-text with native codeswitching support. Built for real-world African audio — noisy environments, multiple speakers, multilingual conversations.',
      features: [
        'Real-time & batch transcription',
        'Codeswitching detection',
        'Speaker diarization',
        'Confidence scoring per segment',
      ],
      accentColor: 'teal',
      icon: Mic,
    },
    {
      badge: 'MT',
      badgeClass: 'badge-coral',
      title: 'Kiliwa Translate',
      subtitle: 'Machine Translation',
      description: 'Purpose-built machine translation that understands the nuances of African languages. Translate between 50+ languages with context-aware accuracy.',
      features: [
        '50+ African language pairs',
        'Context-aware translation',
        'Domain adaptation',
        'Batch & streaming modes',
      ],
      accentColor: 'coral',
      icon: Languages,
    },
    {
      badge: 'NLP',
      badgeClass: 'badge-gold',
      title: 'Kiliwa NLP',
      subtitle: 'Language Understanding',
      description: 'Advanced natural language processing trained on African language datasets. Sentiment analysis, entity recognition, text classification, and more.',
      features: [
        'Named entity recognition',
        'Sentiment analysis',
        'Text classification',
        'Language identification',
      ],
      accentColor: 'gold',
      icon: FileText,
    },
  ];

  readonly deliveryModes = [
    {
      title: 'Sync',
      description: 'Process audio files after completion. Upload, transcribe, and retrieve results via webhooks or polling.',
      icon: RefreshCw,
    },
    {
      title: 'Live',
      description: 'Real-time streaming transcription via WebSocket. Get results as words are spoken with sub-200ms latency.',
      icon: Zap,
    },
  ];
}
