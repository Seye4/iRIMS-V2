import { Component, AfterViewInit } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';

type NavLink = { name: string; href: string };

type StatItem = { id: number; name: string; value: string };

type ToolItem = {
  id: string;
  name: string;
  description: string;
  icon: 'calculator' | 'clipboard' | 'filesearch' | 'clock';
  cta: string;
  badge: string | null;
  features: string[];
};

type FeatureItem = {
  name: string;
  description: string;
  icon: 'filetext' | 'shieldcheck' | 'barchart';
};

type VerificationType = {
  id: 'product' | 'permit' | 'certificate';
  name: string;
  icon: 'checkcircle' | 'truck' | 'award';
};

type GuidelineItem = {
  title: string;
  description: string;
  icon: 'utensils' | 'pill' | 'sparkles' | 'stethoscope' | 'flask' | 'ship';
  pdfUrl?: string; // optional, you can wire real links later
};



@Component({
  selector: 'app-root',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [
    trigger('mobileMenu', [
      state('closed', style({ height: '0px', opacity: 0, overflow: 'hidden' })),
      state('open', style({ height: '*', opacity: 1, overflow: 'hidden' })),
      transition('closed <=> open', animate('200ms ease-in-out')),
    ]),

    // Hero "fade up" (Framer-motion-ish)
    trigger('fadeUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),

    

    
  ],
})
export class HomeComponent implements AfterViewInit {
  // -- NAVBAR --
  isOpen = false;

  navLinks: NavLink[] = [
    { name: 'Services', href: '#' },
    { name: 'Registration', href: '#' },
    { name: 'Resources', href: '#' },
    { name: 'About', href: '#' },
  ];

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  closeMenu(): void {
    this.isOpen = false;
  }

  onPortalLogin(): void {
    // TODO: navigate to your login route
    // this.router.navigate(['/login'])
    console.log('Portal Login');
    this.closeMenu();
  }

  trackByName(_index: number, item: NavLink): string {
    return item.name;
  }

  // --- Hero CTAs ---
  onProductRegistration(): void {
    console.log('Product Registration');
  }
  

  onVerifyProduct(): void {
    console.log('Verify Product');
  }

  // Hero slider images (dummy placeholders)
heroSlides = [
  'https://picsum.photos/id/1018/1920/1080',
  'https://picsum.photos/id/1015/1920/1080',
  'https://picsum.photos/id/1016/1920/1080'
];

currentSlide = 0;

  // --- Stats ---
  stats: StatItem[] = [
    { id: 1, name: 'Products Registered', value: '50,000+' },
    { id: 2, name: 'Inspections Conducted', value: '12,000+' },
    { id: 3, name: 'Import Permits Issued', value: '8,500+' },
    { id: 4, name: 'Active Licenses', value: '15,000+' },
  ];

  statsInView = false;

  // Features for the "Key Features" section
  features: FeatureItem[] = [
    {
      name: 'Product Registration',
      description:
        'Streamlined digital registration process for food, drugs, cosmetics, and medical devices with real-time application tracking.',
      icon: 'filetext',
    },
    {
      name: 'Import/Export Permits',
      description:
        'Efficient processing of import and export clearances for regulated products, ensuring compliance with international standards.',
      icon: 'shieldcheck',
    },
    {
      name: 'Quality Assurance',
      description:
        'Comprehensive laboratory testing, certification services, and post-marketing surveillance to guarantee product safety.',
      icon: 'barchart',
    },
  ];

  featuresInView = false;


// Verification types for the "Verify Product/Permit/Certificate" section
  verificationTypes: VerificationType[] = [
    { id: 'product', name: 'Product Registration', icon: 'checkcircle' },
    { id: 'permit', name: 'Import Permit', icon: 'truck' },
    { id: 'certificate', name: 'Certificate', icon: 'award' },
  ];

  activeType: VerificationType['id'] = 'product';
  verificationNumber = '';

  documentValidationInView = false;

  // Guidelines for the "Guidelines & Resources" section
  guidelines: GuidelineItem[] = [
    {
      title: 'Food Products',
      description: 'Guidelines for food registration, labeling requirements, and safety standards.',
      icon: 'utensils',
      pdfUrl: '#',
    },
    {
      title: 'Pharmaceutical Drugs',
      description: 'Drug registration protocols, GMP requirements, and clinical trial guidelines.',
      icon: 'pill',
      pdfUrl: '#',
    },
    {
      title: 'Cosmetics',
      description: 'Regulations for cosmetic product registration, ingredients, and labeling.',
      icon: 'sparkles',
      pdfUrl: '#',
    },
    {
      title: 'Medical Devices',
      description: 'Classification, registration, and safety monitoring for medical equipment.',
      icon: 'stethoscope',
      pdfUrl: '#',
    },
    {
      title: 'Chemicals',
      description: 'Guidelines for chemical import, handling, storage, and distribution.',
      icon: 'flask',
      pdfUrl: '#',
    },
    {
      title: 'Import/Export',
      description: 'Procedures for port clearance, trade requirements, and documentation.',
      icon: 'ship',
      pdfUrl: '#',
    },
  ];

  guidelinesInView = false;

// Trusted partners for the "Trusted Partners" section
  partners: string[] = ['WHO', 'FDA', 'AU', 'ECOWAS'];

trackByPartner(_i: number, p: string): string {
  return p;
}

// FOOTER LINKS
footerPlatformLinks: string[] = [
  'Product Registration',
  'Import Permits',
  'Laboratory Services',
  'Pharmacovigilance',
  'Guidelines',
];

footerSupportLinks: string[] = [
  'Documentation',
  'API Reference',
  'System Status',
  'Help Center',
  'Contact Us',
];

currentYear: number = new Date().getFullYear();

trackByString(_i: number, s: string): string {
  return s;
}

// Change slide every 5 seconds
ngOnInit() {
  setInterval(() => {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }, 5000);
}

  ngAfterViewInit(): void {
    // Observe the stats section to animate once when it enters viewport
    const el = document.querySelector('.statsbar');
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          this.statsInView = true;
          io.disconnect(); // "once: true"
        }
      },
      { threshold: 0.2 }
    );

    io.observe(el);

// Observer for the "Tools & Resources" section
    const toolsEl = document.querySelector('.tools');
    if (toolsEl) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            this.toolsInView = true;
            io.disconnect(); // once: true
          }
        },
        { threshold: 0.2 }
      );
      io.observe(toolsEl);
    }

    // Observer for the "Key Features" section
    const fl = document.querySelector('.features');
    if (fl) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            this.featuresInView = true;
            io.disconnect(); // once: true
          }
        },
        { threshold: 0.2 }
      );

      io.observe(fl);
    }

    // Observer for the "Verify Product/Permit/Certificate" section
    const vf = document.querySelector('.docval');
    if (vf) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            this.documentValidationInView = true;
            io.disconnect(); // once: true
          }
        },
        { threshold: 0.2 }
      );
      io.observe(vf);
    }

    // Observe the guidelines section to animate once when it enters viewport
    const gl = document.querySelector('.guidelines');
    if (gl) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            this.guidelinesInView = true;
            io.disconnect(); // once: true
          }
        },
        { threshold: 0.2 }
      );

      io.observe(gl);
    }
    
  }

  trackByStatId(_i: number, s: StatItem): number {
    return s.id;
  }

  tools: ToolItem[] = [
    {
      id: 'cost-estimator',
      name: 'Cost Estimator',
      description:
        'Calculate registration fees, processing costs, and other charges for NAFDAC services before you apply.',
      icon: 'calculator',
      cta: 'Estimate Costs',
      badge: 'Popular',
      features: ['Registration fees', 'Laboratory charges', 'Renewal costs'],
    },
    {
      id: 'dossier-check',
      name: 'Dossier Readiness Check',
      description:
        'Verify your submission package is complete with all required documents before submitting your application.',
      icon: 'clipboard',
      cta: 'Check Readiness',
      badge: 'Recommended',
      features: ['Document checklist', 'Format validation', 'Completeness score'],
    },
    {
      id: 'application-tracker',
      name: 'Application Tracker',
      description:
        'Monitor the status of your pending applications and receive real-time updates on processing stages.',
      icon: 'filesearch',
      cta: 'Track Application',
      badge: null,
      features: ['Real-time status', 'Stage notifications', 'Timeline view'],
    },
    {
      id: 'processing-time',
      name: 'Processing Time Calculator',
      description:
        'Get estimated processing timelines based on application type and current workload.',
      icon: 'clock',
      cta: 'Check Timeline',
      badge: null,
      features: ['Time estimates', 'Queue position', 'Fast-track options'],
    },
  ];

  toolsInView = false;

  onToolCta(toolId: string): void {
    console.log('Tool CTA:', toolId);
    // TODO: route based on toolId
  }

  trackByToolId(_i: number, t: ToolItem): string {
    return t.id;
  }

  trackByFeature(_i: number, f: string): string {
    return f;
  }

  onLearnMore(featureName: string): void {
    console.log('Learn more:', featureName);
    // TODO: route or scroll
  }

  trackByFeatureName(_i: number, f: FeatureItem): string {
    return f.name;
  }

  // Verification logic for the "Verify Product/Permit/Certificate" section
  setActiveType(id: VerificationType['id']): void {
    this.activeType = id;
    // optional: clear input when switching
    // this.verificationNumber = '';
  }

  get activeTypeName(): string {
    return this.verificationTypes.find((t) => t.id === this.activeType)?.name ?? 'Document';
  }

  onVerifyNow(): void {
    console.log('Verify:', { type: this.activeType, number: this.verificationNumber });

    // TODO: call your API endpoint here
    // this.http.post('/api/verify', { type: this.activeType, number: this.verificationNumber })...
  }

  trackByVerType(_i: number, t: VerificationType): string {
    return t.id;
  }

  // Guideline download handler for the "Guidelines & Resources" section
  onDownloadGuideline(item: GuidelineItem): void {
    console.log('Download guideline:', item.title, item.pdfUrl);
    // TODO: open/route/download real PDF
    // window.open(item.pdfUrl ?? '#', '_blank');
  }

  trackByGuidelineTitle(_i: number, g: GuidelineItem): string {
    return g.title;
  }
}

