import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  FileText,
  MessageSquare,
  Search,
  Tag,
  Brain,
  ShieldCheck,
} from 'lucide-angular';

@Component({
  selector: 'app-nlp-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './nlp-page.html',
})
export class NlpPage {
  readonly ArrowRight = ArrowRight;

  readonly capabilities = [
    {
      title: 'Sentiment Analysis',
      description:
        'Understand customer sentiment in African languages with nuance — detecting sarcasm, cultural expressions, and tonal context.',
      icon: MessageSquare,
      color: 'coral',
    },
    {
      title: 'Named Entity Recognition',
      description:
        'Extract people, organizations, locations, dates, and monetary values from unstructured text across African languages.',
      icon: Tag,
      color: 'teal',
    },
    {
      title: 'Text Classification',
      description:
        'Categorize support tickets, survey responses, and social media posts automatically — trained on African datasets.',
      icon: FileText,
      color: 'gold',
    },
    {
      title: 'Keyword Extraction',
      description:
        'Identify the most relevant terms and phrases from documents, handling agglutinative morphology and compound words.',
      icon: Search,
      color: 'teal',
    },
    {
      title: 'Language Detection',
      description:
        'Identify 50+ African languages from text input with 98%+ accuracy, including closely related dialects.',
      icon: Brain,
      color: 'coral',
    },
    {
      title: 'PII Redaction',
      description:
        'Automatically detect and redact personally identifiable information for POPIA, NDPR, and AU data protection compliance.',
      icon: ShieldCheck,
      color: 'gold',
    },
  ];

  readonly useCases = [
    {
      industry: 'Financial Services',
      title: 'Customer Feedback Analysis',
      description:
        'Process thousands of customer reviews and support tickets in local languages to identify product issues and satisfaction drivers.',
    },
    {
      industry: 'Telecommunications',
      title: 'Social Listening',
      description:
        'Monitor social media mentions in African languages to track brand sentiment, detect crises early, and understand market perception.',
    },
    {
      industry: 'Healthcare',
      title: 'Clinical Note Processing',
      description:
        'Extract structured information from clinical notes written in local languages for better patient outcomes and research data.',
    },
  ];

  readonly codeExample = `import kiliwa

client = kiliwa.Client(api_key="your-api-key")

# Analyze customer feedback in Yoruba
result = client.nlp.analyze(
    text="Ẹ̀rọ yìí dára gan-an, ṣùgbọ́n iye owó rẹ̀ pọ̀ jù",
    features=["sentiment", "entities", "language"],
)

print(f"Language: {result.language}")       # yo (Yoruba)
print(f"Sentiment: {result.sentiment}")     # mixed
print(f"Score: {result.sentiment_score}")   # 0.35
for entity in result.entities:
    print(f"  {entity.text} → {entity.type}")`;
}
