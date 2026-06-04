import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Clock,
  CircleCheck,
  Globe,
  TrendingUp,
  Terminal,
  Lock,
  ExternalLink,
} from 'lucide-angular';

@Component({
  selector: 'app-wander-difference',
  imports: [LucideAngularModule],
  templateUrl: './wander-difference.html',
})
export class WanderDifferenceComponent {
  readonly ExternalLink = ExternalLink;

  readonly benefits = [
    {
      icon: Clock,
      title: 'Reduce Call Handling Time',
      description: 'Automate post-call processing and reduce average handle time with real-time transcription and summarization.',
      color: 'teal',
    },
    {
      icon: CircleCheck,
      title: 'Automate QA Review',
      description: 'Replace manual quality assurance with AI-powered compliance monitoring across every customer interaction.',
      color: 'coral',
    },
    {
      icon: Globe,
      title: 'Scale Across Languages',
      description: 'Support multilingual customers at scale without hiring language-specific agents. One API, 50+ African languages.',
      color: 'gold',
    },
    {
      icon: TrendingUp,
      title: 'Improve Agent Performance',
      description: 'Surface actionable insights from every conversation to coach agents and improve first-call resolution rates.',
      color: 'teal',
    },
    {
      icon: Terminal,
      title: 'Simple API Integration',
      description: 'Non-disruptive integration with your existing stack. RESTful API, WebSocket streaming, and SDKs for major languages.',
      color: 'coral',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'SOC 2 compliant infrastructure with end-to-end encryption. Data residency options across African regions.',
      color: 'gold',
    },
  ];

  readonly codeExample = `import kiliwa

client = kiliwa.Client(api_key="your-key")

# Transcribe audio in Swahili
result = client.speech.transcribe(
    audio_url="https://example.com/call.wav",
    language="sw",
    speaker_labels=True,
    enable_codeswitching=True
)

print(result.text)
# "Habari, ninaweza kusaidia nini leo?"

print(result.confidence)
# 0.962`;
}
