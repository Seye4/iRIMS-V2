import { Component, OnDestroy, OnInit } from '@angular/core';

type Slide = {
  tag: string;
  title: string;
  description: string;
  accent: 'emerald' | 'blue' | 'amber' | 'rose' | 'indigo' | 'cyan';
  bgFrom: string;
  bgTo: string;
  image: string;
  pattern: string;
};

const AUTO_PLAY_INTERVAL = 8000; // ms
const TICK_INTERVAL = 50;        // ms
const INCREMENT = (TICK_INTERVAL / AUTO_PLAY_INTERVAL) * 100;

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent implements OnInit, OnDestroy {
  slides: Slide[] = [
    {
      tag: 'Market Authorization',
      title: 'World-Class Market Authorization & Product Licensing',
      description:
        'Streamlined electronic product registration for pharmaceutical, food, and cosmetic products following international GBT standards.',
      accent: 'emerald',
      bgFrom: '#004d2c',
      bgTo: '#006633',
      image:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2000',
      pattern: 'radial-gradient(rgba(255, 255, 255, 0.10) 1px, transparent 1px)',
    },
    {
      tag: 'Risk-based GMP Inspection',
      title: 'Standardized Risk-Based GMP Inspection Management',
      description:
        'Digital scheduling and execution of Good Manufacturing Practice audits to ensure global quality compliance across manufacturing sites.',
      accent: 'blue',
      bgFrom: '#003d22',
      bgTo: '#00552b',
      image:
        'https://images.unsplash.com/photo-1532187875605-183823247322?auto=format&fit=crop&q=80&w=2000',
      pattern:
        'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
    },
    {
      tag: 'Laboratory Analysis',
      title: 'Integrated Laboratory Analysis & Testing Workflows',
      description:
        "High-precision laboratory sample tracking and automated analysis reporting integrated with NAFDAC's national lab network.",
      accent: 'amber',
      bgFrom: '#002d18',
      bgTo: '#004d2c',
      image:
        'https://images.unsplash.com/photo-1576086213369-97a306dca664?auto=format&fit=crop&q=80&w=2000',
      pattern:
        'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 2px, transparent 2px, transparent 10px)',
    },
    {
      tag: 'Post Marketing',
      title: 'Comprehensive Post-Marketing Quality Surveillance',
      description:
        'Continuous monitoring of registered products in the market to ensure sustained quality, safety, and regulatory compliance.',
      accent: 'rose',
      bgFrom: '#00331a',
      bgTo: '#004d2c',
      image:
        'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=2000',
      pattern: 'radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px)',
    },
    {
      tag: 'Pharmacovigilance',
      title: 'Advanced Pharmacovigilance & Drug Safety Monitoring',
      description:
        'Robust ADR reporting and signal detection systems to identify and evaluate safety concerns throughout the product lifecycle.',
      accent: 'indigo',
      bgFrom: '#002b16',
      bgTo: '#004020',
      image:
        'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=2000',
      pattern: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
    },
    {
      tag: 'Clinical Trial',
      title: 'Ethical Clinical Trial Authorization & Monitoring',
      description:
        'Streamlined ethical review, authorization, and inspection of clinical trials to safeguard trial participants and research integrity.',
      accent: 'cyan',
      bgFrom: '#001d0f',
      bgTo: '#00331a',
      image:
        'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=2000',
      pattern:
        'repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.04) 0px, rgba(255, 255, 255, 0.04) 1px, transparent 1px, transparent 8px)',
    },
  ];

  currentSlide = 0;
  isPaused = false;
  progress = 0;

  private timerId: any = null;

  ngOnInit(): void {
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  onMouseEnter(): void {
    this.isPaused = true;
  }

  onMouseLeave(): void {
    this.isPaused = false;
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.progress = 0;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.progress = 0;
  }

  goToSlide(idx: number): void {
    this.currentSlide = idx;
    this.progress = 0;
  }

  titleParts(slide: Slide): { before: string; after: string; hasTag: boolean } {
    const i = slide.title.indexOf(slide.tag);
    if (i < 0) return { before: slide.title, after: '', hasTag: false };
    return {
      before: slide.title.slice(0, i),
      after: slide.title.slice(i + slide.tag.length),
      hasTag: true,
    };
  }

  trackByIndex(i: number): number {
    return i;
  }

  bgGradient(slide: Slide): string {
    // mimic your "bg-gradient-to-br from.. to.." with opacity layering handled in CSS
    return `linear-gradient(135deg, ${slide.bgFrom}E6, ${slide.bgTo}CC)`;
  }

  private startTimer(): void {
    this.stopTimer();
    this.timerId = setInterval(() => {
      if (this.isPaused) return;

      const next = this.progress + INCREMENT;
      if (next >= 100) {
        this.nextSlide();
        this.progress = 0;
      } else {
        this.progress = next;
      }
    }, TICK_INTERVAL);
  }

  private stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}