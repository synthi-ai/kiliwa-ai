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
