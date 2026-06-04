import { Component } from '@angular/core';
import {
  LucideAngularModule,
  ArrowRight,
  BookOpen,
  Code,
  Mic,
  FileText,
  Languages,
  Terminal,
  Webhook,
  Key,
} from 'lucide-angular';

@Component({
  selector: 'app-docs-page',
  imports: [LucideAngularModule],
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-6"
            >
              <span class="text-gradient">Developer</span> Documentation
            </h1>
            <p class="text-white/60 text-lg md:text-xl leading-relaxed mb-8">
              Everything you need to integrate Kiliwa AI into your application. SDKs, API
              references, guides, and code samples.
            </p>
            <div class="glass-card max-w-xl mx-auto p-1 flex items-center">
              <input
                type="text"
                placeholder="Search documentation..."
                class="flex-1 bg-transparent border-0 outline-none text-white placeholder-white/40 px-4 py-3 text-sm"
              />
              <button class="btn-teal !py-2.5 !px-5 text-sm">Search</button>
            </div>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 kiliwa-wax-bg">
        <div class="container-kiliwa relative z-10">
          <h2 class="text-2xl font-bold font-display text-white mb-10">Quick Start</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            @for (guide of quickStart; track guide.title) {
              <div class="glass-card p-6 group card-glow cursor-pointer">
                <div
                  class="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  [class]="'bg-kiliwa-' + guide.color + '/10'"
                >
                  <lucide-icon
                    [img]="guide.icon"
                    [size]="20"
                    [class]="'text-kiliwa-' + guide.color"
                  ></lucide-icon>
                </div>
                <h3 class="text-white font-semibold font-display mb-2">{{ guide.title }}</h3>
                <p class="text-white/50 text-sm leading-relaxed">{{ guide.description }}</p>
              </div>
            }
          </div>

          <h2 class="text-2xl font-bold font-display text-white mb-10">API Reference</h2>
          <div class="grid md:grid-cols-3 gap-6 mb-20">
            @for (api of apiSections; track api.title) {
              <div class="glass-card p-6 group">
                <div class="flex items-center gap-3 mb-4">
                  <lucide-icon
                    [img]="api.icon"
                    [size]="20"
                    [class]="'text-kiliwa-' + api.color"
                  ></lucide-icon>
                  <h3 class="text-white font-semibold font-display">{{ api.title }}</h3>
                </div>
                <ul class="space-y-2">
                  @for (endpoint of api.endpoints; track endpoint) {
                    <li
                      class="text-white/50 text-sm hover:text-kiliwa-teal transition-colors cursor-pointer"
                    >
                      {{ endpoint }}
                    </li>
                  }
                </ul>
              </div>
            }
          </div>

          <h2 class="text-2xl font-bold font-display text-white mb-10">SDKs & Libraries</h2>
          <div class="grid md:grid-cols-3 gap-6">
            @for (sdk of sdks; track sdk.name) {
              <div class="glass-card p-6 flex items-start gap-4">
                <div
                  class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0"
                >
                  <span class="text-white font-mono text-sm font-bold">{{ sdk.short }}</span>
                </div>
                <div>
                  <h4 class="text-white font-semibold mb-1">{{ sdk.name }}</h4>
                  <p class="text-white/50 text-xs font-mono mb-2">{{ sdk.install }}</p>
                  <span class="text-white/30 text-xs">{{ sdk.version }}</span>
                </div>
              </div>
            }
          </div>
        </div>
      </section>
    </main>
  `,
})
export class DocsPage {
  readonly ArrowRight = ArrowRight;

  readonly quickStart = [
    {
      title: 'Get API Key',
      description: 'Create an account and generate your first API key in under a minute.',
      icon: Key,
      color: 'teal',
    },
    {
      title: 'Install SDK',
      description: 'Install our Python, Node.js, or Go SDK with a single command.',
      icon: Terminal,
      color: 'coral',
    },
    {
      title: 'First API Call',
      description: 'Transcribe audio, analyze text, or translate in just 3 lines of code.',
      icon: Code,
      color: 'gold',
    },
    {
      title: 'Webhooks',
      description: 'Set up webhooks for async processing and real-time event notifications.',
      icon: Webhook,
      color: 'teal',
    },
  ];

  readonly apiSections = [
    {
      title: 'Speech API',
      icon: Mic,
      color: 'teal',
      endpoints: [
        'POST /v1/speech/transcribe',
        'WS /v1/speech/stream',
        'POST /v1/speech/diarize',
        'GET /v1/speech/languages',
      ],
    },
    {
      title: 'NLP API',
      icon: FileText,
      color: 'coral',
      endpoints: [
        'POST /v1/nlp/analyze',
        'POST /v1/nlp/sentiment',
        'POST /v1/nlp/entities',
        'POST /v1/nlp/classify',
      ],
    },
    {
      title: 'Translation API',
      icon: Languages,
      color: 'gold',
      endpoints: [
        'POST /v1/translate',
        'POST /v1/translate/batch',
        'POST /v1/translate/document',
        'GET /v1/translate/languages',
      ],
    },
  ];

  readonly sdks = [
    { name: 'Python', short: 'PY', install: 'pip install kiliwa', version: 'v2.4.0' },
    { name: 'Node.js', short: 'JS', install: 'npm install @kiliwa/sdk', version: 'v2.3.1' },
    { name: 'Go', short: 'GO', install: 'go get github.com/kiliwa/go-sdk', version: 'v1.8.0' },
  ];
}
