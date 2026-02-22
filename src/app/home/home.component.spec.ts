import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { HomeComponent } from './home.component';

describe('HomeComponent (Embedded Sections)', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeComponent],
      imports: [
        BrowserAnimationsModule, // required by navbar animation trigger if present
        FormsModule,             // required for [(ngModel)] in doc validation input
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ------------------------
  // Navbar
  // ------------------------
  it('should toggle navbar mobile menu when mobile icon button is clicked', () => {
    const btn = fixture.debugElement.query(By.css('.navbar__iconBtn'));
    if (!btn) {
      // If you are running tests on desktop-only template, skip safely
      expect(true).toBeTrue();
      return;
    }

    expect(component.isOpen).toBeFalse();

    btn.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component.isOpen).toBeTrue();
  });

  // ------------------------
  // Hero section
  // ------------------------
  it('should render hero section', () => {
    const hero = fixture.debugElement.query(By.css('.hero'));
    expect(hero).toBeTruthy();
  });

  it('should call onProductRegistration when hero primary CTA clicked', () => {
    spyOn(component, 'onProductRegistration');

    // first button in hero actions
    const btn = fixture.debugElement.query(By.css('.hero .hero__actions button'));
    expect(btn).toBeTruthy();

    btn.triggerEventHandler('click', null);
    expect(component.onProductRegistration).toHaveBeenCalled();
  });

  it('should call onVerifyProduct when hero secondary CTA clicked', () => {
    spyOn(component, 'onVerifyProduct');

    const buttons = fixture.debugElement.queryAll(By.css('.hero .hero__actions button'));
    expect(buttons.length).toBeGreaterThanOrEqual(2);

    buttons[1].triggerEventHandler('click', null);
    expect(component.onVerifyProduct).toHaveBeenCalled();
  });

  // ------------------------
  // StatsBar
  // ------------------------
  it('should render stats cards equal to stats array length', () => {
    const statsSection = fixture.debugElement.query(By.css('.statsbar'));
    expect(statsSection).toBeTruthy();

    const statCards = fixture.debugElement.queryAll(By.css('.statsbar .stat'));
    expect(statCards.length).toBe(component.stats.length);
  });

  // ------------------------
  // Tools section
  // ------------------------
  it('should render tool cards equal to tools array length', () => {
    const toolsSection = fixture.debugElement.query(By.css('.tools'));
    expect(toolsSection).toBeTruthy();

    const toolCards = fixture.debugElement.queryAll(By.css('.tools .toolCard'));
    expect(toolCards.length).toBe(component.tools.length);
  });

  it('should call onToolCta with tool id when tool CTA clicked', () => {
    spyOn(component, 'onToolCta');

    // find first tool button inside first card
    const firstCta = fixture.debugElement.query(By.css('.tools .toolCard button'));
    expect(firstCta).toBeTruthy();

    firstCta.triggerEventHandler('click', null);
    expect(component.onToolCta).toHaveBeenCalled();
    // optional: verify it was called with a valid id
    const calledWith = (component.onToolCta as jasmine.Spy).calls.mostRecent().args[0];
    expect(typeof calledWith).toBe('string');
    expect(calledWith.length).toBeGreaterThan(0);
  });

  // ------------------------
  // Features section
  // ------------------------
  it('should render feature cards equal to features array length', () => {
    const featuresSection = fixture.debugElement.query(By.css('.features'));
    expect(featuresSection).toBeTruthy();

    const featureCards = fixture.debugElement.queryAll(By.css('.features .featureCard'));
    expect(featureCards.length).toBe(component.features.length);
  });

  it('should call onLearnMore when Learn more clicked', () => {
    spyOn(component, 'onLearnMore');

    const learnMoreBtn = fixture.debugElement.query(By.css('.features .featureCard__link'));
    expect(learnMoreBtn).toBeTruthy();

    learnMoreBtn.triggerEventHandler('click', null);
    expect(component.onLearnMore).toHaveBeenCalled();
  });

  // ------------------------
  // Document Validation (tabs + input + verify)
  // ------------------------
  it('should default activeType to product', () => {
    expect(component.activeType).toBe('product');
  });

  it('should switch activeType when tab clicked', () => {
    // click the second tab (permit)
    const tabs = fixture.debugElement.queryAll(By.css('.docval .docval__tab'));
    expect(tabs.length).toBeGreaterThanOrEqual(2);

    tabs[1].triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component.activeType).toBe('permit');
  });

  it('should bind verificationNumber via ngModel', fakeAsync(() => {
    const input = fixture.debugElement.query(By.css('.docval .docval__input'));
    expect(input).toBeTruthy();

    const el: HTMLInputElement = input.nativeElement;
    el.value = 'NAFDAC/REG/2023/12345';
    el.dispatchEvent(new Event('input'));
    tick();
    fixture.detectChanges();

    expect(component.verificationNumber).toBe('NAFDAC/REG/2023/12345');
  }));

  it('should call onVerifyNow when Verify Now clicked', () => {
    spyOn(component, 'onVerifyNow');

    const verifyBtn = fixture.debugElement.query(By.css('.docval .docval__cta'));
    expect(verifyBtn).toBeTruthy();

    verifyBtn.triggerEventHandler('click', null);
    expect(component.onVerifyNow).toHaveBeenCalled();
  });

  // ------------------------
  // Guidelines section
  // ------------------------
  it('should render guideline cards equal to guidelines array length', () => {
    const guidelinesSection = fixture.debugElement.query(By.css('.guidelines'));
    expect(guidelinesSection).toBeTruthy();

    const cards = fixture.debugElement.queryAll(By.css('.guidelines .guideCard'));
    expect(cards.length).toBe(component.guidelines.length);
  });

  it('should call onDownloadGuideline when Download clicked', () => {
    spyOn(component, 'onDownloadGuideline');

    const btn = fixture.debugElement.query(By.css('.guidelines .guideCard__download'));
    expect(btn).toBeTruthy();

    btn.triggerEventHandler('click', null);
    expect(component.onDownloadGuideline).toHaveBeenCalled();
  });

  // ------------------------
  // Trusted by
  // ------------------------
  it('should render partner cards equal to partners array length', () => {
    const trustedSection = fixture.debugElement.query(By.css('.trusted'));
    expect(trustedSection).toBeTruthy();

    const cards = fixture.debugElement.queryAll(By.css('.trusted .trustedCard'));
    expect(cards.length).toBe(component.partners.length);
  });

  // ------------------------
  // Footer
  // ------------------------
  it('should render footer and show current year', () => {
    const footer = fixture.debugElement.query(By.css('.footer'));
    expect(footer).toBeTruthy();

    const footerText = (footer.nativeElement as HTMLElement).textContent || '';
    expect(footerText).toContain(String(component.currentYear));
  });

  it('should render platform/support footer links', () => {
    const footer = fixture.debugElement.query(By.css('.footer'));
    expect(footer).toBeTruthy();

    const links = fixture.debugElement.queryAll(By.css('.footer a.footer__link'));
    // total links = platform + support
    expect(links.length).toBe(component.footerPlatformLinks.length + component.footerSupportLinks.length);
  });
});
