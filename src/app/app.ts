import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Capo { foto: string; nome: string; nota: string; }
interface Categoria { nome: string; foto?: string; }

const WA_NUM = '3394737721';
const WA_TXT = '339 473 7721';

@Component({
  selector: 'app-root',
  template: `
<div class="sipario" aria-hidden="true">
  <img src="logo-scritta.png" alt="" width="955" height="262">
</div>

<div class="avviso">Anteprima di proposta, non è il sito ufficiale di Ersi Moda. I dati segnati "da verificare" vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="Ersi Moda, inizio pagina"><img src="logo-scritta.png" alt="Ersi Moda" width="955" height="262"></a>
  <nav>
    <a href="#collezione">Collezione</a>
    <a href="#scarpe">Scarpe</a>
    <a href="#negozio">Il negozio</a>
  </nav>
  <a class="btn piccolo magnete" [href]="wa" target="_blank" rel="noopener">WhatsApp</a>
</header>

<main id="top">
  <section class="hero" (pointermove)="inclina($event)" (pointerleave)="raddrizza()">
    <img class="ghirlanda" src="ghirlanda.png" alt="" aria-hidden="true" width="505" height="148">
    <div class="hero-testo">
      <p class="sopra">Madonna dell'Arco · Sant'Anastasia</p>
      <h1 class="titolo">
        <span class="riga"><span class="w">Nuovi&nbsp;</span><span class="w">arrivi,</span></span>
        <span class="riga"><span class="w corsivo">ogni settimana</span></span>
      </h1>
      <p class="sotto">Abbigliamento, scarpe e accessori donna. Jeans, tute, piumini, bijoux e tutto quello che arriva in negozio, scelto per te a Madonna dell'Arco.</p>
      <div class="azioni">
        <a class="btn magnete" [href]="wa" target="_blank" rel="noopener">Scrivici su WhatsApp</a>
        <a class="btn bordo magnete" href="#collezione">Guarda la collezione</a>
      </div>
      <p class="num">WhatsApp {{ waTxt }}</p>
    </div>
    <div class="pila" [style.--rx.deg]="rx()" [style.--ry.deg]="ry()">
      <figure class="f f1"><img src="piumino-verde.jpg" alt="Piumino trapuntato verde bosco con cappuccio" width="800" height="1061"></figure>
      <figure class="f f2"><img src="jeans.jpg" alt="Look con maglia azzurra traforata e jeans chiari" width="800" height="1067"></figure>
      <figure class="f f3"><img src="berretto.jpg" alt="Berretto in maglia bordeaux" width="800" height="1067"></figure>
      <span class="timbro">Nuovi<br>arrivi</span>
    </div>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (n of [1, 2]; track n) {
        <span>@for (c of nastro; track c) { {{ c }} <i>✦</i> }</span>
      }
    </div>
  </div>

  <section class="categorie">
    <div class="intesta rivela">
      <h2>Trova il tuo <em>stile</em></h2>
      <p>Le categorie delle nostre storie in evidenza su Instagram. Passa sopra un nome per vedere un capo.</p>
    </div>
    <ul class="elenco" (pointermove)="seguiAnteprima($event)" (pointerleave)="anteprima.set(null)">
      @for (c of categorie; track c.nome; let i = $index) {
        <li class="rivela" (pointerenter)="anteprima.set(c.foto ?? null)" (focusin)="anteprima.set(c.foto ?? null)" tabindex="0">
          <span class="n">0{{ i + 1 }}</span><span class="nome">{{ c.nome }}</span><span class="freccia" aria-hidden="true">→</span>
        </li>
      }
    </ul>
    <div class="anteprima" [class.on]="anteprima()" [style.left.px]="ax()" [style.top.px]="ay()" aria-hidden="true">
      @if (anteprima(); as a) { <img [src]="a" alt=""> }
    </div>
  </section>

  <section id="collezione" class="look">
    <div class="intesta rivela">
      <h2>Capispalla per <em>l'inverno</em></h2>
      <div class="frecce">
        <button type="button" aria-label="Capo precedente" (click)="scorri(-1)">←</button>
        <button type="button" aria-label="Capo successivo" (click)="scorri(1)">→</button>
      </div>
    </div>
    <div class="binario" #binario tabindex="0" aria-label="Lookbook, usa le frecce per scorrere" (keydown)="tasti($event)">
      @for (c of lookbook; track c.foto) {
        <figure class="slide">
          <div class="cornice"><img [src]="c.foto" [alt]="c.nome" loading="lazy" width="800" height="1060"></div>
          <figcaption><strong>{{ c.nome }}</strong><span>{{ c.nota }}</span></figcaption>
        </figure>
      }
    </div>
    <p class="nota">Foto dai post Instagram di novembre e dicembre 2026. Prezzi, taglie e disponibilità da verificare in negozio.</p>
  </section>

  <section id="scarpe" class="scarpe">
    <div class="intesta rivela">
      <h2>Un passo <em>avanti</em></h2>
      <p>Sneakers, mocassini, stivali e pantofole: gli ultimi arrivi di scarpe pubblicati sul profilo.</p>
    </div>
    <div class="griglia">
      @for (s of scarpe; track s.foto; let i = $index) {
        <figure class="scarpa svela">
          <img [src]="s.foto" [alt]="s.nome" loading="lazy" width="800" height="800">
          <figcaption>{{ s.nome }}</figcaption>
        </figure>
      }
    </div>
  </section>

  <section class="bijoux">
    <div class="bj-foto svela"><img src="bijoux.jpg" alt="Collane con croce e strass" loading="lazy" width="800" height="1067"></div>
    <div class="bj-testo rivela">
      <p class="sopra">Bijou 🌸</p>
      <h2>Il dettaglio che <em>fa il look</em></h2>
      <p>Collane, orecchini e accessori per completare ogni outfit. Chiedi in negozio o in DM le novità della settimana.</p>
      <div class="tuta">
        <img src="tuta.jpg" alt="Coordinato in tuta verde oliva" loading="lazy" width="800" height="800">
        <p><strong>Coordinati in tuta</strong> disponibili in vari colori e diverse misure, come scritto nel post del 13 novembre.</p>
      </div>
    </div>
  </section>

  <section id="negozio" class="negozio">
    <div class="vetrina svela"><img src="negozio.jpg" alt="Vetrina del negozio Ersi Moda di sera, con l'insegna" loading="lazy" width="545" height="545"></div>
    <div class="info rivela">
      <h2>Ti aspettiamo <em>in store</em></h2>
      <p class="indirizzo">Via Madonna dell'Arco 81, 80048 Sant'Anastasia (NA)</p>
      <p class="nota">Numero civico da verificare: su Google Maps è 81, sul profilo Instagram 89 e su Facebook 89/83.</p>
      <div class="cifre">
        <div><strong class="conta" data-n="8156">0</strong><span>follower su Instagram</span></div>
        <div><strong class="conta" data-n="2957">0</strong><span>post pubblicati</span></div>
        <div><strong class="conta" data-n="125">0</strong><span>recensioni su Maps</span></div>
      </div>
      <h3>Orari</h3>
      <div class="giorni">
        @for (g of giorni; track g.n) {
          <div [class.chiuso]="g.chiuso"><strong>{{ g.n }}</strong><span>{{ g.chiuso ? 'Chiuso' : '9:30-13:30' }}</span><span>{{ g.chiuso ? '' : '16:30-20:30' }}</span></div>
        }
      </div>
      <p class="dicembre">A dicembre aperti anche la domenica, 10:00-13:15 e 17:00-20:15.</p>
      <a class="link" href="https://www.google.com/maps/search/?api=1&query=Ersi+Moda+Via+Madonna+dell'Arco+Sant'Anastasia" target="_blank" rel="noopener">Apri in Google Maps →</a>
    </div>
  </section>

  <section id="contatti" class="contatti">
    <img class="logo-grande" src="logo.png" alt="Ersi Moda, Madonna dell'Arco" width="955" height="413">
    <h2>Hai visto qualcosa che ti piace?</h2>
    <p>Scrivici su WhatsApp con la foto del capo: ti diciamo taglie e colori disponibili.</p>
    <div class="azioni centro">
      <a class="btn magnete" [href]="wa" target="_blank" rel="noopener">WhatsApp {{ waTxt }}</a>
      <a class="btn bordo magnete" href="https://www.instagram.com/ersi_moda_arco/" target="_blank" rel="noopener">Instagram &#64;ersi_moda_arco</a>
      <a class="btn bordo magnete" href="https://www.facebook.com/ersimodamadonnadellarco" target="_blank" rel="noopener">Facebook</a>
    </div>
  </section>
</main>

<footer>
  <span>Ersi Moda · Via Madonna dell'Arco, Sant'Anastasia (NA) · WhatsApp {{ waTxt }}</span>
  <span>Anteprima proposta da Framartech Cloud Solutions (&#64;framartech)</span>
</footer>

<div class="cursore" aria-hidden="true"></div>
  `,
})
export class App implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private mm?: gsap.MatchMedia;
  private pulizie: Array<() => void> = [];

  protected readonly waTxt = WA_TXT;
  protected readonly wa = 'https://wa.me/39' + WA_NUM + '?text=' + encodeURIComponent('Ciao Ersi Moda! Vorrei informazioni su un capo 🌸');
  protected readonly rx = signal(0);
  protected readonly ry = signal(0);
  protected readonly anteprima = signal<string | null>(null);
  protected readonly ax = signal(0);
  protected readonly ay = signal(0);

  protected readonly nastro = ['Nuovi arrivi', 'Jeans', 'Tute', 'Gonne', 'Accessori', 'Over', 'Scarpe', 'Bijoux'];

  protected readonly categorie: Categoria[] = [
    { nome: 'Jeans', foto: 'jeans.jpg' },
    { nome: 'Tute', foto: 'tuta.jpg' },
    { nome: 'Gonne' },
    { nome: 'Accessori', foto: 'berretto.jpg' },
    { nome: 'Over', foto: 'piumino-malva.jpg' },
  ];

  protected readonly lookbook: Capo[] = [
    { foto: 'piumino-verde.jpg', nome: 'Piumino trapuntato verde bosco', nota: 'Con cappuccio e collo alto' },
    { foto: 'piumino-malva.jpg', nome: 'Piumino trapuntato malva', nota: 'Cappuccio foderato' },
    { foto: 'piumino-nero.jpg', nome: 'Piumino trapuntato nero', nota: 'Il classico che sta con tutto' },
    { foto: 'jeans.jpg', nome: 'Maglia traforata e jeans', nota: 'Azzurro polvere, denim chiaro' },
    { foto: 'berretto.jpg', nome: 'Berretto in maglia', nota: 'Bordeaux, morbido e caldo' },
  ];

  protected readonly scarpe: Capo[] = [
    { foto: 'stivale-borchie.jpg', nome: 'Stivale texano con borchie', nota: '' },
    { foto: 'sneaker-ricamo.jpg', nome: 'Sneaker con ricamo gioiello', nota: '' },
    { foto: 'mocassino-leopardato.jpg', nome: 'Mocassino leopardato foderato', nota: '' },
    { foto: 'sneaker-platform.jpg', nome: 'Sneaker platform bicolore', nota: '' },
    { foto: 'pantofola-strass.jpg', nome: 'Pantofola con strass e pelliccia', nota: '' },
    { foto: 'anfibio.jpg', nome: 'Anfibio stringato nero', nota: '' },
    { foto: 'mocassino-nero.jpg', nome: 'Mocassino nero con morsetto', nota: '' },
    { foto: 'stivaletto.jpg', nome: 'Stivaletto con bordo intrecciato', nota: '' },
  ];

  protected readonly giorni = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(n => ({ n, chiuso: n === 'Dom' }));

  private get el(): HTMLElement { return this.host.nativeElement; }
  private ridotto(): boolean { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

  protected inclina(e: PointerEvent): void {
    if (this.ridotto() || e.pointerType !== 'mouse') return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    this.rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  }
  protected raddrizza(): void { this.rx.set(0); this.ry.set(0); }

  protected seguiAnteprima(e: PointerEvent): void {
    const r = (e.currentTarget as HTMLElement).parentElement!.getBoundingClientRect();
    this.ax.set(e.clientX - r.left);
    this.ay.set(e.clientY - r.top);
  }

  protected scorri(dir: number): void {
    const b = this.el.querySelector('.binario') as HTMLElement;
    const s = b.querySelector('.slide') as HTMLElement;
    b.scrollBy({ left: dir * (s.offsetWidth + 24), behavior: this.ridotto() ? 'auto' : 'smooth' });
  }
  protected tasti(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') { e.preventDefault(); this.scorri(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.scorri(-1); }
  }

  ngAfterViewInit(): void {
    const el = this.el;
    this.mm = gsap.matchMedia();

    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      // sipario d'apertura
      const tl = gsap.timeline();
      tl.fromTo('.sipario img', { clipPath: 'inset(0 100% 0 0)', opacity: 1 }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power2.inOut' })
        .to('.sipario', { yPercent: -100, duration: .8, ease: 'power3.inOut' }, '+=.25')
        .set('.sipario', { display: 'none' })
        .from('.titolo .w', { yPercent: 110, opacity: 0, rotate: 4, duration: 1, stagger: .12, ease: 'power4.out' }, '-=.35')
        .from('.hero .sopra, .hero .sotto, .hero .azioni, .hero .num', { y: 24, opacity: 0, duration: .7, stagger: .08 }, '-=.6')
        .from('.pila .f', { clipPath: 'inset(100% 0 0 0)', duration: 1.1, stagger: .15, ease: 'power3.out' }, '-=1')
        .from('.timbro', { scale: 0, rotate: -90, duration: .7, ease: 'back.out(2)' }, '-=.4')
        .from('.ghirlanda', { y: -120, duration: 1.2, ease: 'bounce.out' }, '-=.9');

      // parallasse hero
      gsap.to('.pila .f1', { yPercent: -12, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.pila .f3', { yPercent: 18, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // nastro che accelera con lo scroll
      gsap.to('.nastro .scorre', { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '.nastro', start: 'top bottom', end: 'bottom top', scrub: true } });

      // testi
      gsap.utils.toArray<HTMLElement>('.rivela').forEach(r => {
        gsap.from(r, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 88%' } });
      });
      // foto che si svelano a tendina
      gsap.utils.toArray<HTMLElement>('.svela').forEach((r, i) => {
        gsap.fromTo(r, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, delay: (i % 4) * .08, ease: 'power3.inOut', scrollTrigger: { trigger: r, start: 'top 90%' } });
        const img = r.querySelector('img');
        if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: r, start: 'top 90%' } });
      });
      // lookbook: le slide entrano a cascata
      gsap.from('.slide', { x: 120, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.binario', start: 'top 85%' } });
      // vetrina in lento zoom
      gsap.fromTo('.vetrina img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.negozio', start: 'top bottom', end: 'bottom top', scrub: true } });
      // logo finale scritto da sinistra
      gsap.fromTo('.logo-grande', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.contatti', start: 'top 75%' } });
      // contatori
      gsap.utils.toArray<HTMLElement>('.conta').forEach(c => {
        const o = { v: 0 };
        gsap.to(o, { v: +c.dataset['n']!, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 90%' }, onUpdate: () => { c.textContent = Math.round(o.v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); } });
      });
    });

    this.mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.sipario', { display: 'none' });
    });

    // contatori sempre con il valore finale se non animati
    el.querySelectorAll<HTMLElement>('.conta').forEach(c => { if (this.ridotto()) c.textContent = (+c.dataset['n']!).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); });

    // cursore e bottoni magnetici solo con mouse
    this.mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const cur = el.querySelector('.cursore') as HTMLElement;
      cur.style.display = 'block';
      const xTo = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' });
      const yTo = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
      const muovi = (e: PointerEvent) => { cur.style.opacity = '1'; xTo(e.clientX); yTo(e.clientY); };
      const sopra = (e: Event) => cur.classList.toggle('grande', !!(e.target as HTMLElement).closest?.('a,button,li[tabindex],.slide,.scarpa'));
      addEventListener('pointermove', muovi);
      addEventListener('pointerover', sopra);
      const mag = el.querySelectorAll<HTMLElement>('.magnete');
      const fns: Array<[HTMLElement, (e: PointerEvent) => void, () => void]> = [];
      mag.forEach(m => {
        const mv = (e: PointerEvent) => { const r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }); };
        const out = () => gsap.to(m, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' });
        m.addEventListener('pointermove', mv); m.addEventListener('pointerleave', out);
        fns.push([m, mv, out]);
      });
      return () => {
        cur.style.display = 'none';
        removeEventListener('pointermove', muovi);
        removeEventListener('pointerover', sopra);
        fns.forEach(([m, mv, out]) => { m.removeEventListener('pointermove', mv); m.removeEventListener('pointerleave', out); });
      };
    });

    // ricalcola dopo il caricamento delle immagini
    const ref = () => ScrollTrigger.refresh();
    addEventListener('load', ref);
    this.pulizie.push(() => removeEventListener('load', ref));
  }

  ngOnDestroy(): void {
    this.mm?.revert();
    this.pulizie.forEach(f => f());
  }
}
