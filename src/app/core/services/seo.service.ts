import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { DOCUMENT } from '@angular/common';

export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

const DEFAULTS = {
  siteName: 'Kiliwa AI',
  baseUrl: 'https://kiliwa.ai',
  defaultImage: 'https://kiliwa.ai/og/default.png',
  twitterHandle: '@kiliwa_ai',
  locale: 'en',
};

const ROUTE_SEO: Record<string, SeoData> = {
  '/': {
    title: 'Kiliwa AI — Speech & Language AI for Africa',
    description:
      'Production-ready speech recognition, machine translation, and NLP for 50+ African languages. Trusted by MTN, Safaricom, and leading African enterprises.',
    keywords:
      'African AI, speech-to-text Africa, NLP African languages, machine translation, Swahili STT, Yoruba NLP, African language API, Kiliwa AI',
    ogType: 'website',
  },
  '/about': {
    title: 'About Kiliwa AI — Building AI That Understands Africa',
    description:
      'Founded in Nairobi, Kiliwa AI builds language AI infrastructure for the African continent. 50+ languages, 15M+ daily API calls, 99.2% accuracy.',
    keywords:
      'Kiliwa AI team, African AI company, Nairobi AI startup, language technology Africa',
    ogType: 'website',
  },
  '/products/speech': {
    title: 'Kiliwa Speech — African Speech-to-Text API',
    description:
      'Production-ready speech recognition for 50+ African languages. Real-time transcription, code-switching detection, and speaker diarization.',
    keywords:
      'African speech-to-text, Swahili transcription, Yoruba ASR, African voice recognition, speech API Africa',
  },
  '/products/nlp': {
    title: 'Kiliwa NLP — Natural Language Processing for African Languages',
    description:
      'Sentiment analysis, NER, text classification, and language detection for 50+ African languages. Models trained on African datasets.',
    keywords:
      'African NLP, sentiment analysis Africa, named entity recognition, text classification African languages',
  },
  '/products/translate': {
    title: 'Kiliwa Translate — Machine Translation for African Languages',
    description:
      'High-quality machine translation for 50+ African languages. 1,200+ language pairs including African-to-African translations.',
    keywords:
      'African translation, machine translation Africa, Swahili translator, African language pairs, translate API',
  },
  '/pricing': {
    title: 'Pricing — Kiliwa AI',
    description:
      'Simple, transparent pricing for Kiliwa AI APIs. Free tier for developers, scalable plans for startups and enterprises.',
    keywords: 'Kiliwa AI pricing, African AI API cost, speech-to-text pricing, NLP API pricing',
  },
  '/solutions': {
    title: 'Enterprise Solutions — Kiliwa AI',
    description:
      'Language AI solutions for African enterprises. Contact centers, fintech, healthcare, telecoms, and government. On-premise and cloud deployment.',
    keywords:
      'enterprise AI Africa, contact center AI, fintech NLP, healthcare AI Africa, multilingual customer service',
  },
  '/research': {
    title: 'Research & Publications — Kiliwa AI',
    description:
      'Peer-reviewed research on African NLP, speech recognition, and machine translation. Open datasets and university partnerships.',
    keywords:
      'African NLP research, speech recognition papers, machine translation Africa, open datasets African languages',
  },
  '/docs': {
    title: 'Developer Documentation — Kiliwa AI',
    description:
      'API references, SDKs, quick start guides, and code samples for Kiliwa AI Speech, NLP, and Translation APIs.',
    keywords: 'Kiliwa API docs, African AI SDK, speech API reference, NLP API documentation',
  },
  '/signup': {
    title: 'Sign Up — Kiliwa AI',
    description:
      'Create a free Kiliwa AI account. Get instant access to Speech, NLP, and Translation APIs with a generous free tier.',
  },
  '/demo': {
    title: 'Book a Demo — Kiliwa AI',
    description:
      'Schedule a personalized demo of Kiliwa AI. See our Speech, NLP, and Translation APIs in action with your use case.',
  },
  '/careers': {
    title: 'Careers — Kiliwa AI',
    description:
      'Join the Kiliwa AI team. Open positions in ML research, engineering, and developer relations across Nairobi, Lagos, Cape Town, and Accra.',
    keywords: 'Kiliwa AI careers, AI jobs Africa, machine learning jobs Nairobi, NLP engineer Lagos',
  },
  '/blog': {
    title: 'Blog — Kiliwa AI',
    description:
      'Product updates, engineering insights, research highlights, and case studies from the Kiliwa AI team.',
  },
  '/status': {
    title: 'API Status — Kiliwa AI',
    description: 'Real-time status and uptime monitoring for all Kiliwa AI API services.',
  },
  '/privacy': {
    title: 'Privacy Policy — Kiliwa AI',
    description:
      'How Kiliwa AI collects, uses, and protects your data. POPIA, NDPR, GDPR, and AU Convention compliant.',
  },
  '/terms': {
    title: 'Terms of Service — Kiliwa AI',
    description: 'Terms and conditions for using the Kiliwa AI platform and APIs.',
  },
  '/security': {
    title: 'Security — Kiliwa AI',
    description:
      'Enterprise-grade security at Kiliwa AI. SOC 2 certified, AES-256 encryption, African data residency, and zero data retention.',
  },
  '/compliance': {
    title: 'Compliance — Kiliwa AI',
    description:
      'Data protection compliance across Africa. POPIA, NDPR, Kenya DPA, GDPR, and AU Convention adherence.',
  },
  '/404': {
    title: 'Page Not Found — Kiliwa AI',
    description: 'The page you are looking for does not exist.',
    noIndex: true,
  },
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((event) => {
        const path = event.urlAfterRedirects.split('?')[0].split('#')[0];
        const seo = ROUTE_SEO[path];
        if (seo) {
          this.update(seo);
        } else {
          this.update(ROUTE_SEO['/']!);
        }
      });
  }

  update(data: SeoData): void {
    const fullTitle = data.title.includes(DEFAULTS.siteName)
      ? data.title
      : `${data.title} | ${DEFAULTS.siteName}`;

    this.title.setTitle(fullTitle);

    this.meta.updateTag({ name: 'description', content: data.description });

    if (data.keywords) {
      this.meta.updateTag({ name: 'keywords', content: data.keywords });
    }

    this.meta.updateTag({
      name: 'robots',
      content: data.noIndex ? 'noindex, nofollow' : 'index, follow',
    });

    const canonicalPath = data.canonicalPath ?? this.router.url.split('?')[0].split('#')[0];
    const canonicalUrl = `${DEFAULTS.baseUrl}${canonicalPath === '/' ? '' : canonicalPath}`;
    this.setCanonical(canonicalUrl);

    const ogImage = data.ogImage ?? DEFAULTS.defaultImage;
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:image', content: ogImage });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:type', content: data.ogType ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: DEFAULTS.siteName });
    this.meta.updateTag({ property: 'og:locale', content: DEFAULTS.locale });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:site', content: DEFAULTS.twitterHandle });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });
    this.meta.updateTag({ name: 'twitter:image', content: ogImage });
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
