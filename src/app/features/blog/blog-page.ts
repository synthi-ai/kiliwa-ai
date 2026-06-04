import { Component } from '@angular/core';

@Component({
  selector: 'app-blog-page',
  template: `
    <main class="min-h-screen bg-kiliwa-navy">
      <section class="relative py-32 px-4 overflow-hidden">
        <div class="absolute inset-0 hero-gradient"></div>
        <div class="container-kiliwa relative z-10 text-center">
          <div class="max-w-3xl mx-auto">
            <h1
              class="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6"
            >
              Blog
            </h1>
            <p class="text-white/60 text-lg">
              Product updates, engineering insights, and research highlights from the Kiliwa AI
              team.
            </p>
          </div>
        </div>
      </section>

      <section class="relative py-24 px-4 kiliwa-wax-bg">
        <div class="container-kiliwa relative z-10">
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            @for (post of posts; track post.title) {
              <article class="glass-card overflow-hidden group cursor-pointer">
                <div class="h-48 bg-gradient-to-br" [class]="post.gradient"></div>
                <div class="p-6">
                  <div class="flex items-center gap-3 mb-3">
                    <span [class]="'badge-' + post.tagColor + ' !text-xs'">{{ post.tag }}</span>
                    <span class="text-white/30 text-xs">{{ post.date }}</span>
                  </div>
                  <h2
                    class="text-white font-semibold font-display text-lg mb-2 group-hover:text-kiliwa-teal transition-colors"
                  >
                    {{ post.title }}
                  </h2>
                  <p class="text-white/50 text-sm leading-relaxed">{{ post.excerpt }}</p>
                </div>
              </article>
            }
          </div>
        </div>
      </section>
    </main>
  `,
})
export class BlogPage {
  readonly posts = [
    {
      title: 'Introducing Kiliwa Speech v2: 50 Languages, 2x Faster',
      excerpt:
        'Our next-generation speech model achieves state-of-the-art accuracy on African languages while running twice as fast.',
      tag: 'Product',
      tagColor: 'teal',
      date: 'May 2025',
      gradient: 'from-kiliwa-teal/20 to-kiliwa-navy-medium',
    },
    {
      title: 'How We Built a Code-Switching Detector for Contact Centers',
      excerpt:
        'A deep dive into the engineering challenges of detecting language switches in real-time audio streams.',
      tag: 'Engineering',
      tagColor: 'coral',
      date: 'Apr 2025',
      gradient: 'from-kiliwa-coral/20 to-kiliwa-navy-medium',
    },
    {
      title: 'Data Sovereignty: Why African AI Needs African Infrastructure',
      excerpt:
        'Our perspective on data residency, compliance, and building AI infrastructure on the continent.',
      tag: 'Insights',
      tagColor: 'gold',
      date: 'Mar 2025',
      gradient: 'from-kiliwa-gold/20 to-kiliwa-navy-medium',
    },
    {
      title: 'KiliwaVoice-50: An Open Speech Dataset for Africa',
      excerpt:
        'We release 10,000+ hours of speech data across 50 African languages to accelerate research.',
      tag: 'Research',
      tagColor: 'teal',
      date: 'Feb 2025',
      gradient: 'from-kiliwa-teal/20 to-kiliwa-navy-medium',
    },
    {
      title: 'Partnering with Safaricom to Serve 35M Customers',
      excerpt:
        'How Kiliwa AI powers multilingual customer service for East Africa\'s largest telco.',
      tag: 'Case Study',
      tagColor: 'coral',
      date: 'Jan 2025',
      gradient: 'from-kiliwa-coral/20 to-kiliwa-navy-medium',
    },
    {
      title: 'African NLP in 2025: State of the Field',
      excerpt:
        'A comprehensive look at the progress, challenges, and opportunities in African natural language processing.',
      tag: 'Research',
      tagColor: 'gold',
      date: 'Dec 2024',
      gradient: 'from-kiliwa-gold/20 to-kiliwa-navy-medium',
    },
  ];
}
