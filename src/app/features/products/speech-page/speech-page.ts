import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  Mic,
  Globe,
  Zap,
  Shield,
  BarChart3,
  Headphones,
} from 'lucide-angular';

@Component({
  selector: 'app-speech-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './speech-page.html',
})
export class SpeechPage {
  readonly ArrowRight = ArrowRight;
  readonly Mic = Mic;

  readonly stats = [
    { value: '99.2%', label: 'Transcription Accuracy' },
    { value: '50+', label: 'African Languages' },
    { value: '< 200ms', label: 'Real-Time Latency' },
    { value: '15M+', label: 'Daily API Calls' },
  ];

  readonly features = [
    {
      title: 'Real-Time Transcription',
      description:
        'Stream audio via WebSocket and receive transcriptions in real-time with sub-200ms latency.',
      icon: Zap,
      color: 'teal',
    },
    {
      title: 'Code-Switching Detection',
      description:
        'Automatically detects when speakers switch between languages mid-sentence — a reality of African communication.',
      icon: Globe,
      color: 'coral',
    },
    {
      title: 'Speaker Diarization',
      description:
        'Identify and separate multiple speakers in a conversation for contact center and meeting use cases.',
      icon: Headphones,
      color: 'gold',
    },
    {
      title: 'Enterprise-Grade Security',
      description:
        'SOC 2 compliant infrastructure with data residency options across African regions. Your data stays on the continent.',
      icon: Shield,
      color: 'teal',
    },
    {
      title: 'Custom Vocabulary',
      description:
        'Train models on domain-specific terminology for finance, healthcare, telecoms, and legal sectors.',
      icon: BarChart3,
      color: 'coral',
    },
    {
      title: 'Batch Processing',
      description:
        'Upload audio files for asynchronous transcription with webhook callbacks when processing is complete.',
      icon: Mic,
      color: 'gold',
    },
  ];

  readonly languages = [
    { name: 'Swahili', code: 'sw', region: 'East Africa' },
    { name: 'Yoruba', code: 'yo', region: 'West Africa' },
    { name: 'Zulu', code: 'zu', region: 'Southern Africa' },
    { name: 'Amharic', code: 'am', region: 'East Africa' },
    { name: 'Hausa', code: 'ha', region: 'West Africa' },
    { name: 'Wolof', code: 'wo', region: 'West Africa' },
    { name: 'Igbo', code: 'ig', region: 'West Africa' },
    { name: 'Sesotho', code: 'st', region: 'Southern Africa' },
    { name: 'isiXhosa', code: 'xh', region: 'Southern Africa' },
    { name: 'Kinyarwanda', code: 'rw', region: 'East Africa' },
    { name: 'Lingala', code: 'ln', region: 'Central Africa' },
    { name: 'Twi', code: 'tw', region: 'West Africa' },
  ];

  readonly codeExample = `import kiliwa

client = kiliwa.Client(api_key="your-api-key")

# Real-time transcription
transcript = client.speech.transcribe(
    audio="meeting.wav",
    language="auto",          # Auto-detect language
    diarize=True,             # Speaker separation
    code_switching=True       # Handle multi-language
)

for segment in transcript.segments:
    print(f"[{segment.speaker}] {segment.text}")
    print(f"  Language: {segment.language}")
    print(f"  Confidence: {segment.confidence:.1%}")`;
}
