import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  Languages,
  RefreshCw,
  FileUp,
  Globe,
  Gauge,
  Lock,
} from 'lucide-angular';

@Component({
  selector: 'app-translate-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './translate-page.html',
})
export class TranslatePage {
  readonly ArrowRight = ArrowRight;

  readonly features = [
    {
      title: 'Document Translation',
      description:
        'Translate entire documents while preserving formatting. Support for PDF, DOCX, and plain text.',
      icon: FileUp,
      color: 'gold',
    },
    {
      title: 'Real-Time Translation',
      description:
        'Integrate live translation into chat, messaging, and customer support workflows via streaming API.',
      icon: RefreshCw,
      color: 'teal',
    },
    {
      title: 'Context-Aware Models',
      description:
        'Our models understand cultural context, idioms, and domain-specific terminology for accurate translations.',
      icon: Globe,
      color: 'coral',
    },
    {
      title: 'High Throughput',
      description:
        'Process millions of characters per minute with automatic load balancing and horizontal scaling.',
      icon: Gauge,
      color: 'gold',
    },
    {
      title: 'Bi-Directional Pairs',
      description:
        'Translate between any two supported languages — not just to and from English. African-to-African pairs included.',
      icon: Languages,
      color: 'teal',
    },
    {
      title: 'Data Privacy',
      description:
        'Translations are not stored or used for training. Full GDPR, POPIA, and NDPR compliance.',
      icon: Lock,
      color: 'coral',
    },
  ];

  readonly pairs = [
    { from: 'English', to: 'Swahili', example: '"How are you?" → "Habari yako?"' },
    { from: 'French', to: 'Wolof', example: '"Bonjour" → "Nanga def"' },
    { from: 'Yoruba', to: 'Hausa', example: '"Bawo ni" → "Ina kwana"' },
    { from: 'Zulu', to: 'Sesotho', example: '"Sawubona" → "Dumela"' },
    { from: 'Amharic', to: 'English', example: '"ሰላም" → "Hello"' },
    { from: 'Portuguese', to: 'Swahili', example: '"Obrigado" → "Asante"' },
  ];

  readonly codeExample = `import kiliwa

client = kiliwa.Client(api_key="your-api-key")

# Translate between any pair
result = client.translate(
    text="The payment was processed successfully.",
    source="en",
    target="sw",
    formality="formal"
)

print(result.translation)
# "Malipo yameshughulikiwa kwa mafanikio."

# Batch translation
batch = client.translate.batch(
    texts=["Hello", "Thank you", "Goodbye"],
    source="en",
    target="yo"
)
for item in batch:
    print(f"{item.source} → {item.translation}")`;
}
