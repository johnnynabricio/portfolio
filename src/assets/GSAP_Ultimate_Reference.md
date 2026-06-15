# GSAP — Ultimate Reference 2026
> Bible GSAP · Motion Engineering · Architecture Animation · Senior Front-End

---

## TABLE DES MATIÈRES

**FONDATIONS**
1. [Mental Models GSAP](#mental-models)
2. [Cheatsheet Rapide](#cheatsheet)
3. [Quand utiliser quoi ?](#quand-utiliser)

**CORE**
4. [Partie 1 — Mentalité GSAP](#partie-1)
5. [Partie 2 — Les Bases](#partie-2)
6. [Partie 3 — Targets & Sélecteurs](#partie-3)
7. [Partie 4 — Timelines](#partie-4)
8. [Partie 5 — Events & Interactions](#partie-5)
9. [Partie 6 — ScrollTrigger](#partie-6)
10. [Partie 7 — Rendering & Performances](#partie-7)
11. [Partie 8 — GSAP avec React](#partie-8)
12. [Partie 9 — Architecture Moderne](#partie-9)
13. [Partie 10 — Plugins](#partie-10)
14. [Partie 11 — GSAP Avancé](#partie-11)

**ADVANCED**
15. [Partie 12 — GSAP Internals](#partie-12-internals)
16. [Partie 13 — Motion Design Principles](#partie-13-motion)
17. [Partie 14 — Patterns Motion Premium](#partie-14-patterns)
18. [Partie 15 — SVG Avancé](#partie-15-svg)
19. [Partie 16 — Architecture Enterprise](#partie-16-enterprise)
20. [Partie 17 — Écosystème Moderne](#partie-17-ecosystem)
21. [Partie 18 — Anti-Patterns](#partie-18-antipatterns)
22. [Partie 19 — Animation Recipes](#partie-19-recipes)
23. [Partie 20 — Debugging & Audit](#partie-20-debug)

**PRODUCTION**
24. [Partie 21 — Workflow Professionnel](#partie-21-workflow)
25. [Partie 22 — Projets Réels](#partie-22-projets)
26. [Production Checklist Ultime](#checklist)
27. [Erreurs Fréquentes](#erreurs)

---

<a id="mental-models"></a>
## MENTAL MODELS GSAP IMPORTANTS

| Mental Model | Explication |
|---|---|
| **GSAP anime des valeurs dans le temps** | GSAP interpole n'importe quelle valeur numérique entre A et B sur une durée définie |
| **Une Timeline est une orchestration** | Pense comme un réalisateur : chaque élément a sa place dans le temps |
| **Transform coûte quasi rien** | `transform` + `opacity` = GPU uniquement = 60fps garanti |
| **Le scroll peut devenir une timeline** | `scrub` transforme la position de scroll en progress d'une timeline |
| **GSAP contrôle le render loop** | Un seul `rAF` global pour toutes les animations = moteur partagé |
| **Les animations sont des systèmes** | Une animation = config + timeline + cleanup + responsive |
| **Motion = UX** | Les animations guident l'attention, donnent du feedback, racontent une histoire |
| **Déclaratif vs Impératif** | CSS = déclaratif (quoi). GSAP = impératif (comment, quand, dans quel ordre) |
| **`.from()` = animation d'entrée** | Définit l'état de départ, anime vers l'état CSS actuel |
| **`.to()` = animation d'état** | Anime depuis l'état actuel vers la cible |
| **Timeline = chef d'orchestre** | Elle gère les positions, tu n'as plus à calculer les delays |
| **GSAP = interpolation engine** | Il calcule les valeurs intermédiaires frame par frame, pas CSS |
| **Chaque animation = objet JS** | Controllable, killable, seekable, reversible à tout moment |
| **L'easing = âme du mouvement** | Même animation, easing différent = ressenti complètement différent |
| **scroll progress = animation progress** | Avec scrub, scroll 0%→100% = timeline 0%→100% |

---

<a id="cheatsheet"></a>
## CHEATSHEET RAPIDE

| Concept | Sert à quoi | Syntaxe minimale |
|---|---|---|
| `gsap.to()` | Anime vers une valeur | `gsap.to('.el', { x: 100, duration: 0.5 })` |
| `gsap.from()` | Anime depuis une valeur | `gsap.from('.el', { opacity: 0, y: 40 })` |
| `gsap.fromTo()` | Contrôle total départ→arrivée | `gsap.fromTo('.el', { x: -50 }, { x: 0, duration: 1 })` |
| `gsap.set()` | Pose une valeur sans animation | `gsap.set('.el', { opacity: 0 })` |
| `timeline` | Séquence d'animations | `const tl = gsap.timeline()` |
| `stagger` | Décale des éléments multiples | `stagger: 0.1` ou `stagger: { amount: 0.5 }` |
| `ease` | Courbe d'accélération | `ease: 'power2.out'` |
| `repeat` | Répète l'animation | `repeat: -1` (infini) |
| `yoyo` | Joue l'aller-retour | `yoyo: true` (+ `repeat`) |
| `delay` | Délai avant départ | `delay: 0.3` |
| `onComplete` | Callback de fin | `onComplete: () => fn()` |
| `labels` | Nommer un moment | `tl.addLabel('intro', 0.5)` |
| `position param` | Placer dans la timeline | `tl.from('.el', {...}, '-=0.2')` |
| `scrub` | Lier animation au scroll | `scrub: 1` dans scrollTrigger |
| `pin` | Épingler au scroll | `pin: true` dans scrollTrigger |
| `overwrite` | Éviter conflits d'animation | `overwrite: true` ou `'auto'` |
| `clearProps` | Nettoyer les styles inline | `clearProps: 'all'` |
| `quickTo` | Mise à jour continue (cursor) | `gsap.quickTo('.el', 'x', { duration: 0.5 })` |
| `ctx React` | Scope + cleanup React | `const ctx = gsap.context(() => {...}, ref)` |
| `ctx.revert()` | Cleanup React | `return () => ctx.revert()` |
| `killTweensOf` | Stopper les animations | `gsap.killTweensOf('.el')` |
| `getProperty` | Lire une valeur animée | `gsap.getProperty('.el', 'x')` |
| `matchMedia` | Responsive animations | `ScrollTrigger.matchMedia({...})` |
| `batch` | Grouper des ScrollTriggers | `ScrollTrigger.batch('.el', {...})` |
| `Flip.getState` | Capturer état layout | `const s = Flip.getState(el)` |
| `Flip.from` | Animer changement layout | `Flip.from(s, { duration: 0.5 })` |

---

<a id="quand-utiliser"></a>
## QUAND UTILISER QUOI ?

| Situation | Solution recommandée | Pourquoi |
|---|---|---|
| Hover simple (scale, color) | CSS `transition` | Plus léger, natif, pas de JS |
| Animation d'entrée simple | CSS `@keyframes` | Suffisant, pas de dépendance |
| Animation complexe multi-props | GSAP `gsap.to()` | Contrôle, easing avancé |
| Séquence de plusieurs éléments | GSAP `timeline` | Auto-gestion des timings |
| Scroll reveal simple | GSAP + ScrollTrigger | Plus puissant qu'Intersection Observer |
| Animation liée au scroll (scrub) | ScrollTrigger `scrub` | Impossible proprement autrement |
| Section épinglée au scroll | ScrollTrigger `pin` | |
| Transition de layout | `Flip` plugin | Seule solution vraiment propre |
| Texte animé lettre/mot/ligne | `SplitText` plugin | Découpe automatique + accessible |
| Drag & drop fluide | `Draggable` plugin | Inertie, bounds, snap intégrés |
| Animation sur chemin SVG | `MotionPathPlugin` | |
| Curseur custom / mouse follow | `gsap.quickTo()` | Évite les centaines de tweens |
| Scroll inertie globale | `ScrollSmoother` + Lenis | |
| Morphing SVG | `MorphSVGPlugin` | |
| Fullpage / swipe | `Observer` plugin | Unifie wheel + touch |
| Canvas / WebGL animation | GSAP + `onUpdate` | GSAP anime les valeurs, Canvas dessine |
| Three.js transitions | GSAP sur props Three.js | Séparation rendering / transitions |
| Scroll natif simple | CSS `scroll-timeline` (natif) | Si support suffisant, pas de dépendance |
| État UI simple | React state | Pas besoin de GSAP |
| Animation React mount/unmount | GSAP + `gsap.context()` | |
| Accessibilité | `prefers-reduced-motion` | Toujours, non négociable |

---

<a id="partie-1"></a>
## PARTIE 1 — MENTALITÉ GSAP

### Pourquoi GSAP existe

CSS est **déclaratif** — tu décris le résultat, le navigateur décide comment y arriver.
GSAP est **impératif** — tu contrôles chaque valeur, chaque frame, chaque timing avec une précision chirurgicale.

Dès que tu as besoin de **séquencer, contrôler, synchroniser, ou déclencher au scroll**, CSS montre ses limites.

### Limites CSS

| Limite CSS | Impact réel |
|---|---|
| Delays manuels pour les séquences | Fragile, ingérable à la maintenance |
| Pas de pause/play/reverse runtime | Impossible sans JS complexe |
| Easing limité (cubic-bezier) | Pas d'elastic, bounce, spring, custom |
| Impossible de lire l'état courant | Animation repart de zéro si interrompue |
| Pas de scroll-linked animation | Intersection Observer ≠ scrub |
| Transforms conflictuels | `transform: X` écrase `transform: Y` |
| Callbacks inexistants | Pas de "quand l'animation finit, fait ça" |
| Pas de control dynamique | La vitesse ne peut pas changer en cours |

### Limites rAF vanilla

```javascript
// Juste pour un fade in propre avec easing :
function fadeIn(el, duration, easeFn) {
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    el.style.opacity = easeFn(t);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
// → 10 lignes pour un fade.
// → Séquencer 5 éléments avec easings différents = 100+ lignes
// → Pause/reverse = recoder complètement
// → Tu réécris GSAP, en moins bien
```

### Déclaratif vs Impératif

| Dimension | Déclaratif (CSS) | Impératif (GSAP) |
|---|---|---|
| Contrôle | Faible | Total |
| Complexité séquences | Élevée | Faible |
| Pause / Play | Non | Oui |
| Interruptible | Non | Oui |
| Scroll-linked | Non | Oui |
| Responsive | Limité | Complet |
| Callbacks | Non | Oui |
| Dynamic values | Non | Oui |
| Reusable | Faible | Élevé |

### Le pipeline de rendu

```
JS → Style → Layout → Paint → Composite
                ↑               ↑
           COÛTEUX           GRATUIT (GPU)
         top/left/          transform
         width/height       opacity
         margin/padding
```

**Règle absolue** : n'animer que ce qui passe directement au Composite.

---

<a id="partie-2"></a>
## PARTIE 2 — LES BASES GSAP

### `gsap.to()` — Anime vers la cible

Part de l'état actuel du DOM et anime vers les valeurs définies.

```javascript
gsap.to('.box', {
  x: 200,           // translateX(200px)
  opacity: 0.5,
  scale: 1.2,
  rotation: 45,
  duration: 0.8,    // ← secondes (pas ms !)
  ease: 'power2.out',
  delay: 0.2,
});
```

**Quand l'utiliser** : hover, click, état dynamique, mise à jour basée sur data.

---

### `gsap.from()` — Anime depuis la valeur définie

Définit l'état de départ, anime vers l'état CSS actuel.

```javascript
gsap.from('.hero-title', {
  opacity: 0,
  y: 60,
  duration: 1,
  ease: 'power3.out',
});
// L'élément EST à opacity:1 dans le CSS
// GSAP part de 0 et anime vers 1 automatiquement
```

**Quand l'utiliser** : page load, entrée d'éléments, mount React.

---

### `gsap.fromTo()` — Contrôle total

Tu définis les deux états. Rien n'est lu depuis le DOM.

```javascript
gsap.fromTo('.card',
  { opacity: 0, x: -50, scale: 0.9 },           // départ
  { opacity: 1, x: 0, scale: 1, duration: 0.8,
    ease: 'power2.out' }                          // arrivée
);
```

**Quand l'utiliser** : état CSS incertain, animations répétées, garantir la prévisibilité.

---

### `gsap.set()` — Valeur instantanée

```javascript
// Aucune animation, pose la valeur immédiatement
gsap.set('.el', { opacity: 0, y: 40 });
// Équivalent à duration: 0 mais plus lisible et performant
// Usage : préparer l'état initial avant une animation
```

---

### Raccourcis Transforms

| GSAP | CSS équivalent | Note |
|---|---|---|
| `x: 100` | `translateX(100px)` | Peut être `'50%'` ou `'50vw'` |
| `y: -50` | `translateY(-50px)` | |
| `xPercent: -50` | `translateX(-50%)` | Relatif à l'élément |
| `yPercent: -100` | `translateY(-100%)` | |
| `scale: 1.2` | `scale(1.2)` | |
| `scaleX: 0` | `scaleX(0)` | |
| `scaleY: 0` | `scaleY(0)` | |
| `rotation: 45` | `rotate(45deg)` | En degrés |
| `rotationX: 90` | `rotateX(90deg)` | 3D |
| `rotationY: 180` | `rotateY(180deg)` | 3D |
| `skewX: 10` | `skewX(10deg)` | |
| `transformOrigin` | `transform-origin` | `'center bottom'` |
| `transformPerspective` | `perspective()` | Pour les 3D |

> GSAP **compose** tous les transforms sans conflit. CSS ne peut pas faire ça proprement.

---

### Paramètres essentiels

| Paramètre | Type | Description |
|---|---|---|
| `duration` | Number | En **secondes** (défaut: 0.5) |
| `delay` | Number | Attente avant départ (secondes) |
| `ease` | String | Courbe d'accélération |
| `repeat` | Number | Répétitions (-1 = infini) |
| `yoyo` | Boolean | Aller-retour (nécessite repeat) |
| `stagger` | Number/Object | Décalage entre éléments |
| `overwrite` | Boolean/String | Gestion des conflits |
| `clearProps` | String | Nettoie les styles inline à la fin |
| `paused` | Boolean | Ne joue pas automatiquement |
| `immediateRender` | Boolean | Applique les valeurs from() immédiatement |
| `lazy` | Boolean | Optimisation rendering (défaut: true) |
| `autoRound` | Boolean | Arrondit les valeurs pixélisées |
| `callbackScope` | Object | Contexte `this` dans les callbacks |

---

### Easings — Guide complet

| Easing | Comportement | Usage optimal |
|---|---|---|
| `power1/2/3/4.out` | Décélère progressivement | ✅ Entrées UI standard |
| `power2.inOut` | Accélère puis décélère | Transitions entre états |
| `power2.in` | Accélère jusqu'à la fin | Sorties, disparitions |
| `back.out(1.7)` | Dépasse légèrement la cible | CTAs, apparitions "vivantes" |
| `back.in(2)` | Recule avant de partir | Anticipation |
| `elastic.out(1, 0.3)` | Ressort mécanique | Feedbacks, éléments physiques |
| `bounce.out` | Rebondit comme une balle | Jeux, notifications |
| `expo.out` | Freinage ultra rapide | Interfaces modernes premium |
| `circ.out` | Freinage circulaire | Naturel, fluide |
| `sine.inOut` | Très doux, sinusoïdal | Loops, respirations |
| `none` / `linear` | Constant | Scrub ScrollTrigger, loops |
| `steps(n)` | Par paliers discrets | Sprite animations, compteurs |

**Logique des suffixes** :
```
.in    → lent au début, rapide à la fin   (comme accélérer)
.out   → rapide au début, lent à la fin   (comme freiner) ← le plus naturel
.inOut → lent → rapide → lent             (le plus "poli")
```

**Règle pro** : `power2.out` entrée · `power2.inOut` transition · `power2.in` sortie.
Sur 90% des projets UI, ces trois suffisent.

---

### Stagger

```javascript
// Simple
gsap.from('.card', { opacity: 0, y: 30, stagger: 0.1 });

// Avancé
gsap.from('.card', {
  opacity: 0, y: 30,
  stagger: {
    amount: 0.6,        // durée totale distribuée entre tous les éléments
    from: 'center',     // 'start' | 'end' | 'center' | 'random' | index
    ease: 'power1.out', // easing du stagger lui-même
    grid: [4, 3],       // si grille 2D, stagger en spirale depuis from
    axis: 'x',          // pour grilles : uniquement l'axe x ou y
  },
});
```

---

### Callbacks

```javascript
gsap.to('.el', {
  x: 100,
  onStart:             () => {},           // au démarrage
  onUpdate:            () => {},           // à chaque frame
  onComplete:          () => {},           // à la fin normale
  onRepeat:            () => {},           // à chaque répétition
  onReverseComplete:   () => {},           // quand reverse() atteint le début
  onInterrupt:         () => {},           // si killée avant la fin
});
```

---

<a id="partie-3"></a>
## PARTIE 3 — TARGETS & SÉLECTEURS

### Types de targets acceptés

| Type | Exemple | Comportement |
|---|---|---|
| String CSS | `'.card'` | `querySelectorAll` — **tous** les matches |
| Element DOM | `document.querySelector('.el')` | Cet élément précis |
| NodeList | `document.querySelectorAll('.el')` | Tous les éléments |
| Array | `[el1, el2, el3]` | Les éléments listés |
| Objet JS | `{ value: 0 }` | Anime des propriétés JS (counter, canvas, Three.js) |
| React ref | `ref.current` | L'élément DOM du composant |

### `gsap.utils` — Utilitaires essentiels

```javascript
// toArray — convertit tout en Array JS
const cards = gsap.utils.toArray('.card');
cards.filter((_, i) => i % 2 === 0);

// selector — scope à un parent (essentiel React)
const q = gsap.utils.selector(containerRef);
gsap.from(q('.title'), { opacity: 0 }); // cherche DANS le container seulement

// random
gsap.utils.random(0, 100)         // nombre aléatoire
gsap.utils.random(0, 100, 5)      // arrondi au multiple de 5
gsap.utils.random([1, 2, 3])      // élément aléatoire du tableau

// mapRange — mappe une plage vers une autre
const map = gsap.utils.mapRange(0, 100, -50, 50);
map(50) // → 0

// clamp
const clamp = gsap.utils.clamp(0, 100);
clamp(150) // → 100

// interpolate — lerp entre valeurs (nombres, couleurs, objets)
const lerp = gsap.utils.interpolate(0, 100);
lerp(0.5) // → 50
const colorLerp = gsap.utils.interpolate('#ff0000', '#0000ff');
colorLerp(0.5) // → violet

// pipe — compose des utilitaires
const transform = gsap.utils.pipe(
  gsap.utils.clamp(0, 100),
  gsap.utils.mapRange(0, 100, -30, 30),
  Math.round,
);

// shuffle — mélange un tableau
const shuffled = gsap.utils.shuffle(gsap.utils.toArray('.card'));
```

---

<a id="partie-4"></a>
## PARTIE 4 — TIMELINES

### Définition

Un conteneur de temps. Les animations ajoutées se placent automatiquement les unes après les autres. Un changement de timing se propage à toute la séquence.

```javascript
const tl = gsap.timeline({
  defaults: { ease: 'power2.out', duration: 0.7 },
  paused: true,
  repeat: -1,
  repeatDelay: 1,
  yoyo: true,
  onComplete: () => {},
  onUpdate: () => {},
});

tl
  .from('.logo',     { opacity: 0, x: -20 })
  .from('.title',    { opacity: 0, y: 40 })
  .from('.subtitle', { opacity: 0, y: 20 })
  .from('.cta',      { opacity: 0, scale: 0.9, ease: 'back.out' });
```

---

### Position Parameters — Le concept central

```javascript
tl.from('.el', { opacity: 0 }, POSITION)

"<"          // début de la précédente (parallèle total)
">"          // fin de la précédente (séquentiel, défaut implicite)
"-=0.2"      // fin de timeline - 0.2s (overlap)
"+=0.3"      // fin de timeline + 0.3s (pause)
"<0.2"       // début précédente + 0.2s
">-0.3"      // fin précédente - 0.3s
"<50%"       // 50% de la durée de la précédente
1.5          // position absolue à 1.5s
"intro"      // label nommé
"intro+=0.2" // label + 0.2s
```

**Schéma visuel** :
```
">"   [══A══][══B══]              séquentiel
"<"   [══A══]                     parallèle
      [══B══]
"-=0.2" [══A══]                   overlap
              [══B══]    ← -0.2s avant fin A
"+=0.3" [══A══]   [══B══]         pause entre A et B
```

---

### Contrôles de Timeline

```javascript
tl.play()            // joue depuis la position actuelle
tl.pause()           // pause
tl.resume()          // reprend
tl.reverse()         // joue en sens inverse ← pattern toggle pro
tl.restart()         // repart du début
tl.seek(1.5)         // va à 1.5s sans animer
tl.seek('intro')     // va au label sans animer
tl.progress(0.5)     // va à 50% de la durée
tl.time(2)           // va à 2s
tl.timeScale(2)      // 2x plus vite
tl.timeScale(0.5)    // 2x plus lentement
tl.kill()            // détruit la timeline
tl.invalidate()      // relit les valeurs initiales (utile après resize)
tl.duration()        // durée totale calculée
tl.totalDuration()   // durée avec repeats
tl.isActive()        // en cours d'animation ?
tl.reversed()        // est en mode reverse ?
```

### Pattern Toggle — menu, modal, accordion

```javascript
const tl = gsap.timeline({ paused: true });
tl.to('.menu', { x: 0, duration: 0.4 })
  .from('.menu-item', { opacity: 0, x: -20, stagger: 0.06 }, '<0.1');

btn.addEventListener('click', () => {
  tl.reversed() ? tl.play() : tl.reverse();
  // reverse() respecte les easings → fermeture fluide
});
```

### Timelines imbriquées

```javascript
function createHeaderAnim()  { const tl = gsap.timeline(); /* ... */ return tl; }
function createHeroAnim()    { const tl = gsap.timeline(); /* ... */ return tl; }
function createFooterAnim()  { const tl = gsap.timeline(); /* ... */ return tl; }

const master = gsap.timeline();
master
  .add(createHeaderAnim(), 0)
  .add(createHeroAnim(), '-=0.3')
  .add(createFooterAnim(), '>0.2');
// chaque fonction peut être testée indépendamment
```

---

<a id="partie-5"></a>
## PARTIE 5 — EVENTS & INTERACTIONS

### Hover — Pattern professionnel

```javascript
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      y: -8, scale: 1.03,
      duration: 0.3, ease: 'power2.out',
      overwrite: true,  // ← TOUJOURS sur les hovers
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      y: 0, scale: 1,
      duration: 0.4, ease: 'power2.inOut',
      overwrite: true,
    });
  });
});
// Easing asymétrique = sensation premium :
// entrée rapide (power2.out) + sortie douce (power2.inOut)
```

### `overwrite` — Gestion des conflits

```javascript
// Sans overwrite : deux tweens sur la même prop → tremblement
// Avec overwrite:
gsap.to('.el', { x: 100, overwrite: true });  // annule tout tween en conflit

// Global recommandé :
gsap.defaults({ overwrite: 'auto' }); // gère intelligemment les conflits
```

### `quickTo` — Curseur et mousemove

```javascript
// ❌ Crée un nouveau tween à chaque mousemove
document.addEventListener('mousemove', e => {
  gsap.to('.cursor', { x: e.clientX, y: e.clientY });
  // → des centaines de tweens/seconde
});

// ✅ quickTo — met à jour la destination du même tween
const moveX = gsap.quickTo('.cursor', 'x', { duration: 0.5, ease: 'power3.out' });
const moveY = gsap.quickTo('.cursor', 'y', { duration: 0.5, ease: 'power3.out' });

document.addEventListener('mousemove', e => {
  moveX(e.clientX);
  moveY(e.clientY);
  // → un seul tween réutilisé, destination mise à jour
});
```

### Effet magnétique

```javascript
btn.addEventListener('mousemove', e => {
  const rect  = btn.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width  / 2) * 0.35;
  const y = (e.clientY - rect.top  - rect.height / 2) * 0.35;
  gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out', overwrite: true });
});
btn.addEventListener('mouseleave', () => {
  gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', overwrite: true });
});
```

---

<a id="partie-6"></a>
## PARTIE 6 — SCROLLTRIGGER

### Setup

```javascript
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger); // ← JAMAIS oublier
```

### Schéma mental start/end

```
"[position sur l'élément] [position sur le viewport]"

"top bottom"      → haut élément touche bas viewport    → entre en vue
"top center"      → haut élément au centre du viewport
"top top"         → haut élément au sommet du viewport
"center center"   → centres alignés
"bottom top"      → bas élément sort par le haut du viewport

Raccourcis viewport : top=0%, center=50%, bottom=100%, "80%"=80%
Raccourcis élément  : top, center, bottom + offset en px ou %
```

### Syntaxe de base

```javascript
gsap.from('.section-title', {
  opacity: 0, y: 50, duration: 0.8, ease: 'power2.out',
  scrollTrigger: {
    trigger: '.section-title',
    start: 'top 80%',
    end: 'bottom 20%',
    markers: true,       // DEBUG — retirer en production !
    once: true,          // ne rejoue pas
    toggleClass: 'is-visible', // ajoute/retire une classe CSS
  },
});
```

### `scrub`

```javascript
// scrub: true → suit exactement le scroll (instantané)
// scrub: 1    → lag de 1s (smooth, recommandé)
// scrub: 0.5  → lag de 0.5s (plus réactif)

gsap.from('.visual', {
  opacity: 0, y: 100,
  scrollTrigger: {
    trigger: '.section',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    ease: 'none', // OBLIGATOIRE avec scrub
  },
});
```

### `pin` + scroll storytelling

```javascript
const tl = gsap.timeline();
tl
  .from('.step-1', { opacity: 0, x: -50 })
  .from('.step-2', { opacity: 0, x:  50 })
  .from('.step-3', { scale: 0, ease: 'back.out' });

ScrollTrigger.create({
  trigger: '.story-section',
  start: 'top top',
  end: '+=2000',
  pin: true,
  scrub: 1,
  animation: tl,
});
```

### `toggleActions`

```
"onEnter onLeave onEnterBack onLeaveBack"
Valeurs : play pause resume reverse restart complete reset none

Exemples courants :
"play none none reverse"    → joue, reverse en remontant
"play pause resume none"    → pause si on sort
"restart none none none"    → rejoue à chaque entrée
"play none none reset"      → remet à zéro en remontant
```

### Callbacks

```javascript
ScrollTrigger.create({
  trigger: '.el',
  onEnter:     () => {},
  onLeave:     () => {},
  onEnterBack: () => {},
  onLeaveBack: () => {},
  onUpdate: (self) => {
    console.log(self.progress);    // 0 → 1
    console.log(self.direction);   // 1=bas, -1=haut
    console.log(self.velocity);    // vitesse scroll
    console.log(self.isActive);    // entre start et end ?
  },
  onToggle: (self) => console.log(self.isActive),
});
```

### ScrollTrigger.batch — Performances listes

```javascript
ScrollTrigger.batch('.card', {
  start: 'top 85%',
  onEnter: elements => {
    gsap.from(elements, {
      opacity: 0, y: 40,
      stagger: 0.08, duration: 0.7, ease: 'power2.out',
    });
  },
  onLeaveBack: elements => {
    gsap.to(elements, { opacity: 0, y: 40, stagger: 0.05 });
  },
});
```

### Scroll horizontal

```javascript
const sections = gsap.utils.toArray('.h-section');
gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.h-container',
    pin: true, scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => `+=${document.querySelector('.h-container').offsetWidth}`,
  },
});
```

### Responsive + Refresh

```javascript
ScrollTrigger.matchMedia({
  '(min-width: 768px)': function() {
    const tween = gsap.to(/* ... */);
    return () => tween.kill(); // cleanup auto
  },
  '(max-width: 767px)': function() { /* mobile */ },
});

// Après images/fonts chargées ou contenu dynamique :
ScrollTrigger.refresh();
document.fonts.ready.then(() => ScrollTrigger.refresh());
```

---

<a id="partie-7"></a>
## PARTIE 7 — RENDERING & PERFORMANCES

### Pipeline de rendu complet

```
JS → Style Recalc → Layout (Reflow) → Paint (Repaint) → Composite

Layout    : top, left, width, height, margin, padding, font-size, display...
Paint     : color, background, box-shadow, border-radius, visibility...
Composite : transform, opacity ← GPU uniquement, thread séparé
```

### Tableau des propriétés

| Propriété | Pipeline déclenché | Coût | Recommandation |
|---|---|---|---|
| `transform` (x, y, scale, rot) | Composite | ✅ Très faible | **Toujours** |
| `opacity` | Composite | ✅ Très faible | **Toujours** |
| `filter` (blur, brightness) | Paint+Composite | ⚠️ Moyen | Peu d'éléments |
| `background-color` | Paint | ⚠️ Moyen | OK si rare |
| `color` | Paint | ⚠️ Faible | OK sur texte |
| `border-radius` | Paint | ⚠️ Moyen | Éviter en animation |
| `box-shadow` | Paint | ❌ Lourd | Utiliser pseudo-élément |
| `width` / `height` | Layout+Paint+Composite | ❌ Très coûteux | Utiliser `scaleX/Y` |
| `top` / `left` | Layout+Paint+Composite | ❌ Très coûteux | **Jamais** → `x/y` |
| `margin` / `padding` | Layout+Paint+Composite | ❌ Très coûteux | **Jamais** en animation |
| `clip-path` | Paint+Composite | ⚠️ Variable | Simple = OK |

### GSAP = un seul rAF global

```
Vanilla naïf :
  3 animations → 3 rAF callbacks → pipeline rendu 3× par frame

GSAP :
  3 animations → 1 seul rAF → calcule tout → batch les écritures → 1 seul rendu
  → 3× moins d'appels au pipeline de rendu
```

### `will-change`

```css
/* ✅ Uniquement sur les éléments animés en continu */
.spinner, .cursor { will-change: transform; }

/* ❌ JAMAIS sur tout */
* { will-change: transform; } /* crash mémoire GPU sur mobile */
```

GSAP gère `will-change` automatiquement. Évite de le définir manuellement.

### Layout Thrashing

```javascript
// ❌ Lecture + écriture en alternance → recalcul forcé
els.forEach(el => {
  const w = el.offsetWidth;    // lit → force le layout
  el.style.width = w * 2;      // écrit → invalide le layout
  // itération suivante : re-lecture d'un layout invalidé
});

// ✅ Toutes les lectures, puis toutes les écritures
const widths = Array.from(els).map(el => el.offsetWidth);
els.forEach((el, i) => { el.style.width = widths[i] * 2 + 'px'; });
// → 1 seul calcul de layout
```

### Propriétés GPU alternatives

```javascript
// ❌ box-shadow en animation
gsap.to('.card', { boxShadow: '0 20px 40px rgba(0,0,0,0.3)' });

// ✅ Pseudo-élément opacity (shadow déjà rendue, on change son opacity)
// CSS : .card::after { box-shadow: 0 20px 40px rgba(0,0,0,0.3); opacity: 0; }
gsap.to('.card::after', { opacity: 1, duration: 0.3 }); // composite only

// ❌ width en animation
gsap.to('.bar', { width: '100%', duration: 1 });

// ✅ scaleX (même effet visuel, GPU uniquement)
gsap.to('.bar', { scaleX: 1, transformOrigin: 'left center', duration: 1 });
```

---

<a id="partie-8"></a>
## PARTIE 8 — GSAP AVEC REACT

### Les 3 règles fondamentales

```
1. useRef        → cibler les éléments (jamais querySelector dans un composant)
2. useLayoutEffect → animer (avant le premier paint, évite le flash)
3. gsap.context() + ctx.revert() → cleanup propre, zéro memory leak
```

### Pattern officiel

```javascript
import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

function Hero() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title',    { opacity: 0, y: 60, duration: 1 });
      gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.7, delay: 0.3 });
      gsap.from('.hero-cta',      { opacity: 0, scale: 0.9, delay: 0.6, ease: 'back.out' });
    }, containerRef); // ← scope : les sélecteurs cherchent DANS containerRef

    return () => ctx.revert(); // ← cleanup toutes les animations du contexte
  }, []);

  return (
    <section ref={containerRef}>
      <h1 className="hero-title">Titre</h1>
      <p className="hero-subtitle">Sous-titre</p>
      <button className="hero-cta">CTA</button>
    </section>
  );
}
```

### `useEffect` vs `useLayoutEffect`

```
useEffect      → APRÈS le premier paint navigateur
               → l'utilisateur peut voir 1 frame de l'état non-animé (flash)

useLayoutEffect → AVANT le premier paint navigateur
               → GSAP pose les valeurs initiales avant que l'user voit quoi que ce soit
               → toujours préférer pour les animations d'entrée
```

### SSR / Next.js

```javascript
import { useEffect, useLayoutEffect } from 'react';

// Hook isomorphique — useLayoutEffect client, useEffect serveur
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;
```

### Animation sur prop/state change

```javascript
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to(barRef.current, {
      width: `${progress}%`,
      duration: 0.6, ease: 'power2.out',
      overwrite: true,  // si progress change rapidement
    });
  });
  return () => ctx.revert();
}, [progress]); // dépendance React → re-déclenche à chaque changement
```

### Custom Hooks

```javascript
// hooks/useGsapReveal.js
export function useGsapReveal(options = {}) {
  const ref = useRef(null);
  const { y = 40, duration = 0.8, start = 'top 80%' } = options;

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0, y, duration,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return ref;
}

// Utilisation : const ref = useGsapReveal({ y: 60 });
// <h2 ref={ref}>Titre</h2>
```

### Tableau récapitulatif React

| Situation | Hook | Pattern |
|---|---|---|
| Animation au mount | `useLayoutEffect` | `gsap.context()` + `ctx.revert()` |
| Animation sur prop | `useLayoutEffect([prop])` | `overwrite: true` |
| ScrollTrigger | `useLayoutEffect` | `gsap.context()` — cleanup inclus |
| Toggle play/reverse | `useLayoutEffect([bool])` | Timeline `play()`/`reverse()` |
| SSR / Next.js | Custom hook | `useIsomorphicLayoutEffect` |
| Réutilisable | Custom hook | `useGsapReveal()`, `useTimeline()` |
| Page transition | `useLayoutEffect([route])` | `clearProps: 'all'` à la fin |

---

<a id="partie-9"></a>
## PARTIE 9 — ARCHITECTURE MODERNE

### Structure recommandée

```
src/
├── animations/
│   ├── config.js           ← constantes globales
│   ├── core.js             ← setup plugins, defaults
│   ├── timelines/
│   │   ├── hero.js         ← createHeroTimeline(container)
│   │   ├── loader.js       ← createLoaderTimeline(onComplete)
│   │   └── nav.js
│   ├── interactions/
│   │   ├── hover.js        ← applyHoverLift(els, opts)
│   │   └── cursor.js
│   └── scroll/
│       ├── reveals.js      ← revealFade(), revealStagger()
│       └── parallax.js
├── hooks/
│   ├── useGsapReveal.js
│   ├── useTimeline.js
│   └── useIsomorphicLayoutEffect.js
└── components/
    └── HeroSection/
        ├── HeroSection.jsx
        └── HeroSection.anim.js  ← animations isolées
```

### `config.js` — Source de vérité unique

```javascript
export const DURATION = {
  fast: 0.2, normal: 0.4, medium: 0.6, slow: 0.8, xslow: 1.2,
};
export const EASE = {
  enter:  'power2.out',
  exit:   'power2.in',
  inOut:  'power2.inOut',
  back:   'back.out(1.7)',
  spring: 'elastic.out(1, 0.3)',
  expo:   'expo.out',
};
export const STAGGER = {
  fast:   0.05,
  normal: 0.08,
  slow:   0.12,
  list:   { amount: 0.5, from: 'start' },
  grid:   { amount: 0.6, from: 'center' },
  random: { amount: 0.6, from: 'random' },
};
export const SCROLL = {
  start:      'top 80%',
  startEarly: 'top 90%',
  startLate:  'top 60%',
  center:     'top center',
  scrub:      1,
};
```

### `core.js` — Setup global

```javascript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DURATION, EASE } from './config';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ duration: DURATION.medium, ease: EASE.enter, overwrite: 'auto' });
ScrollTrigger.config({ ignoreMobileResize: true });
document.fonts.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger };
```

### `.anim.js` — Composants propres

```javascript
// HeroSection.anim.js
export function initHeroAnimations(container) {
  const cleanups = [];
  const tl = createHeroTimeline(container);
  cleanups.push(() => tl.kill());
  const hoverCleanup = applyHoverLift(container.querySelectorAll('.cta'));
  cleanups.push(hoverCleanup);
  return () => cleanups.forEach(fn => fn());
}

// HeroSection.jsx
useLayoutEffect(() => {
  const cleanup = initHeroAnimations(containerRef.current);
  return cleanup;
}, []);
// → Le composant ne sait pas comment l'animation fonctionne
```

---

<a id="partie-10"></a>
## PARTIE 10 — PLUGINS GSAP

### Vue d'ensemble

| Plugin | Gratuit | Usage principal | Essentiel ? |
|---|---|---|---|
| ScrollTrigger | ✅ | Animations au scroll | ✅ Oui |
| Flip | ✅ | Transitions de layout | ✅ Souvent |
| Draggable | ✅ | Drag & drop fluide | Selon projet |
| MotionPathPlugin | ✅ | Animation sur chemin SVG | Selon projet |
| Observer | ✅ | Swipe/scroll/wheel unifié | Selon projet |
| TextPlugin | ✅ | Typewriter, text swap | Léger |
| EasePack | ✅ | Easings supplémentaires | Souvent |
| SplitText | Club | Texte en chars/mots/lignes | ✅ Premium |
| ScrollSmoother | Club | Scroll inertie globale | Sites premium |
| DrawSVGPlugin | Club | Tracé SVG animé | Selon projet |
| MorphSVGPlugin | Club | Morphing formes SVG | Selon projet |
| GSDevTools | Club | Debug visuel interactif | Dev only |

### SplitText — Texte premium

```javascript
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

const split = new SplitText('.title', { type: 'lines,words,chars' });
// → split.lines | split.words | split.chars = arrays animables

// Reveal par ligne avec mask
split.lines.forEach(line => {
  const wrap = document.createElement('div');
  wrap.style.overflow = 'hidden';
  line.parentNode.insertBefore(wrap, line);
  wrap.appendChild(line);
});

gsap.from(split.lines, {
  y: '110%', duration: 0.8, stagger: 0.1, ease: 'power3.out',
  scrollTrigger: { trigger: '.title', start: 'top 85%', once: true },
});

// TOUJOURS nettoyer après
split.revert(); // remet le DOM original
```

### Flip — Transitions de layout

```javascript
import { Flip } from 'gsap/Flip';
gsap.registerPlugin(Flip);

// 1. Capture AVANT le changement
const state = Flip.getState(elements);

// 2. Effectue le changement (classe, ordre DOM, display...)
element.classList.toggle('expanded');

// 3. Anime vers le nouvel état
Flip.from(state, {
  duration: 0.5, ease: 'power2.inOut',
  scale: true,    // inclut les changements de taille
  nested: true,   // anime aussi les enfants
  absolute: true, // garde les éléments sortants dans le flux pendant l'anim
  onEnter: els => gsap.from(els, { opacity: 0, scale: 0.8, duration: 0.3 }),
  onLeave: els => gsap.to(els, { opacity: 0, scale: 0.8, duration: 0.2 }),
});
```

### Observer

```javascript
import { Observer } from 'gsap/Observer';
gsap.registerPlugin(Observer);

Observer.create({
  type: 'wheel,touch,pointer',
  onDown: () => goToNextSection(),
  onUp:   () => goToPrevSection(),
  tolerance: 10,
  preventDefault: true,
});
```

### DrawSVGPlugin

```javascript
gsap.from('#path', {
  drawSVG: '0%',
  duration: 2, ease: 'power2.inOut',
  scrollTrigger: { trigger: '#svg', start: 'top 80%', once: true },
});
// drawSVG: '25% 75%' → anime seulement le segment du milieu
```

### ScrollSmoother

```javascript
// HTML requis : wrapper > content
const smoother = ScrollSmoother.create({
  wrapper: '#smooth-wrapper',
  content: '#smooth-content',
  smooth: 1.5,
  effects: true, // active data-speed et data-lag
});
// <img data-speed="0.5" /> → parallaxe déclaratif
// <div data-lag="0.5" />   → lag déclaratif
// Désactiver sur mobile obligatoirement
```

---

<a id="partie-11"></a>
## PARTIE 11 — GSAP AVANCÉ

### Valeurs fonctionnelles

```javascript
gsap.from('.card', {
  y:        (i)              => 40 + i * 15,
  rotation: (i)              => (i % 2 === 0 ? -3 : 3),
  duration: (i, target)      => 0.5 + i * 0.04,
  opacity:  (i, target, arr) => 0,
  stagger: 0.07,
});

// Particules aléatoires
gsap.from('.particle', {
  x:        () => gsap.utils.random(-300, 300),
  y:        () => gsap.utils.random(-400, -100),
  rotation: () => gsap.utils.random(-180, 180),
  duration: () => gsap.utils.random(0.8, 1.5),
  opacity: 0,
  stagger: { amount: 0.8, from: 'random' },
});
```

### Canvas + GSAP

```javascript
const state = { x: 0, y: 0, radius: 20, color: '#ff6b6b' };

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = state.color;
  ctx.beginPath();
  ctx.arc(state.x, state.y, state.radius, 0, Math.PI * 2);
  ctx.fill();
}

gsap.to(state, {
  x: 400, y: 200, radius: 60, color: '#4ecdc4',
  duration: 2, ease: 'power2.inOut',
  onUpdate: render, // ← pattern clé : GSAP anime, Canvas dessine
});
```

### Three.js + GSAP

```javascript
// Rotation mesh au scroll
gsap.to(mesh.rotation, {
  y: Math.PI * 4, ease: 'none',
  scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 },
});

// Position caméra animée
gsap.to(camera.position, { x: 2, y: 1, z: 3, duration: 1.5, ease: 'power2.inOut' });

// Couleur matériau
const color = new THREE.Color(0xff6b6b);
gsap.to(material.color, { r: color.r, g: color.g, b: color.b, duration: 1 });

// Mouse parallaxe — quickTo obligatoire
const moveX = gsap.quickTo(mesh.rotation, 'y', { duration: 0.8, ease: 'power3.out' });
const moveY = gsap.quickTo(mesh.rotation, 'x', { duration: 0.8, ease: 'power3.out' });
document.addEventListener('mousemove', e => {
  moveX((e.clientX / window.innerWidth - 0.5) * 0.5);
  moveY((e.clientY / window.innerHeight - 0.5) * 0.3);
});
```

### CustomEase

```javascript
import { CustomEase } from 'gsap/CustomEase';
gsap.registerPlugin(CustomEase);

CustomEase.create('premium', 'M0,0 C0.16,0 0.16,1 1,1');
CustomEase.create('snappy',  'M0,0 C0.6,0 0.4,1 1,1');
CustomEase.create('bounce',  'M0,0 C0.25,0.46 0.45,0.94 1,1');
// → Courbe copiée depuis Figma, DevTools, ou dessinée sur gsap.com/ease-visualizer

gsap.to('.el', { x: 300, ease: 'premium', duration: 1 });
```

---

<a id="partie-12-internals"></a>
## PARTIE 12 — GSAP INTERNALS

### Architecture interne — Vue d'ensemble

```
┌─────────────────────────────────────────────────────┐
│                   GSAP ENGINE                       │
│                                                     │
│  GlobalTimeline ←────────────────────────────────   │
│  │                                                  │
│  ├── Ticker (RAF loop unique)                        │
│  │    └── tick() à chaque frame                     │
│  │         → parcourt tous les tweens actifs        │
│  │         → calcule les valeurs interpolées        │
│  │         → batch les écritures DOM                │
│  │                                                  │
│  ├── Tween Registry                                 │
│  │    └── Map de tous les tweens actifs             │
│  │                                                  │
│  ├── PropTween (chaîne de propriétés)               │
│  │    └── optimisé par type de propriété            │
│  │                                                  │
│  └── Transform Cache                                │
│       └── évite les re-lectures du DOM              │
└─────────────────────────────────────────────────────┘
```

### Le Ticker — moteur central

GSAP utilise **un seul `requestAnimationFrame`** pour toutes les animations actives simultanément. C'est fondamentalement différent du vanilla naïf.

```javascript
// Vanilla naïf — chaque animation a son propre rAF
function anim1() { rAF(anim1); /* frame */ }
function anim2() { rAF(anim2); /* frame */ }
function anim3() { rAF(anim3); /* frame */ }
// → 3 callbacks rAF → navigateur appelle 3 fonctions par frame
// → 3 chances de layout thrashing

// GSAP interne — un seul ticker global
gsap.ticker.add(function globalTick(time) {
  // Parcourt TOUS les tweens actifs
  activeAnimations.forEach(tween => {
    tween.render(time); // calcule la valeur interpolée
  });
  // Applique toutes les valeurs en batch
  flushDOM();
});
// → 1 seul callback rAF → 1 seule passe d'écriture DOM
```

**Accès au ticker** :

```javascript
// Ajouter une fonction au ticker GSAP (même loop que les animations)
gsap.ticker.add((time, delta, frame) => {
  // time  = temps total en secondes
  // delta = ms depuis le dernier frame (utile pour physics)
  // frame = numéro de frame
  myThreeScene.render();
});

// Supprimer une fonction
gsap.ticker.remove(myFunction);

// FPS ciblé (défaut : basé sur le display rate)
gsap.ticker.fps(60);

// lagSmoothing : évite les sauts si l'onglet était inactif
gsap.ticker.lagSmoothing(500, 33);
// → si le gap > 500ms, considère max 33ms écoulés
// → évite l'animation "téléportation" après tab switch
```

---

### Transform Caching

GSAP maintient un cache interne des valeurs de transform pour chaque élément. Au lieu de relire `getComputedStyle()` à chaque frame (coûteux), il utilise ses propres valeurs trackées.

```javascript
// Vanilla — relit le DOM à chaque fois
function tick() {
  const current = parseFloat(getComputedStyle(el).transform); // coûteux
  el.style.transform = `translateX(${current + 1}px)`;
}

// GSAP — utilise son cache interne
// Il sait que el.x = 47 sans relire le DOM
// → aucun appel à getComputedStyle pendant l'animation
```

---

### Lazy Rendering

Par défaut, `gsap.from()` applique les valeurs initiales au premier tick, pas immédiatement à la création. Cela permet de créer des animations dans `<head>` ou avant le DOMContentLoaded sans erreurs.

```javascript
// immediateRender: true  → applique from() IMMÉDIATEMENT à la création
// immediateRender: false → attend le premier tick (défaut pour gsap.from())

gsap.from('.el', {
  opacity: 0,
  immediateRender: true, // force l'application avant le premier rendu
  // Utile en React avec useLayoutEffect pour éviter le flash
});
```

---

### Interpolation Engine

GSAP détecte automatiquement le type de valeur et utilise l'interpolateur approprié :

```
Nombre   : 0 → 100        → interpolation numérique
Couleur  : #fff → #000    → interpolation RGB
String   : '0px' → '100%' → détecte l'unité, convertit si nécessaire
Complexe : 'matrix(...)' → décompose en composants animables
SVG attr : cx, cy, r      → interpolateur SVG
```

---

### Overwrite Management

```javascript
// 'auto' (recommandé) — intelligent
// Tue uniquement les tweens qui animent les MÊMES propriétés sur le MÊME élément
gsap.defaults({ overwrite: 'auto' });

// true — tue TOUS les tweens actifs sur l'élément
gsap.to('.el', { x: 100, overwrite: true });

// false — laisse coexister (risque de conflit)
gsap.to('.el', { x: 100, overwrite: false });
```

---

### autoSleep

GSAP désactive automatiquement le ticker quand aucune animation n'est active (autoSleep). Il redémarre dès qu'une nouvelle animation est créée. Économie de batterie significative.

```javascript
// Configurer le délai avant autoSleep (défaut: 120 frames = ~2s)
gsap.config({ autoSleep: 60 }); // sleep après 60 frames d'inactivité
```

---

### Comparaison GSAP vs Alternatives

| Aspect | rAF Vanilla | Web Animations API | CSS Animations | GSAP |
|---|---|---|---|---|
| RAF unique | ❌ Multiple | ❌ Multiple | ✅ Natif | ✅ Un seul |
| Transform caching | ❌ | ❌ | ✅ | ✅ |
| Séquençage | ❌ Manuel | ⚠️ Limité | ❌ Delays | ✅ Timeline |
| Pause/Seek/Reverse | ❌ | ✅ | ❌ | ✅ |
| Easing custom | ⚠️ Manual | ✅ Limité | ⚠️ cubic-bezier | ✅ Complet |
| Scroll-linked | ❌ | ❌ | ✅ (natif) | ✅ ScrollTrigger |
| Cross-browser | ⚠️ | ⚠️ | ✅ | ✅ |
| Bundle size | 0kb | 0kb | 0kb | ~30kb |
| React integration | ⚠️ | ⚠️ | ✅ | ✅ context() |

---

<a id="partie-13-motion"></a>
## PARTIE 13 — MOTION DESIGN PRINCIPLES

### Pourquoi certaines animations semblent "cheap"

```
❌ Cheap animation signs :
- Durée trop longue (>800ms pour UI)
- Easing linéaire ou trop mécanique
- Tous les éléments bougent identiquement
- Pas de hiérarchie (tout arrive en même temps)
- Transform + opacity pas respectés (saccades)
- Pas de relation physique (rien ne réagit à rien)
- Over-animation (tout bouge toujours)

✅ Premium animation signs :
- Timing court et précis (200-600ms pour UI)
- Easing organique (power2.out, expo.out)
- Stagger créant un rythme visuel
- Hiérarchie claire (ce qui compte arrive en premier)
- Animations liées physiquement (cause → effet)
- Présence intentionnelle (chaque anim a une raison)
```

---

### Les 12 principes appliqués à l'UI

**1. Anticipation**
```javascript
// L'élément recule légèrement AVANT de partir
// → prépare l'œil à ce qui va se passer
gsap.to('.btn', { x: -5, duration: 0.1, ease: 'power2.in',
  onComplete: () => gsap.to('.btn', { x: 200, duration: 0.5, ease: 'expo.out' })
});
// Ou via back.in() directement
gsap.to('.btn', { x: 200, duration: 0.6, ease: 'back.in(2)' });
```

**2. Follow Through / Secondary Motion**
```javascript
// Les enfants réagissent APRÈS le parent → physique naturelle
const tl = gsap.timeline();
tl
  .to('.menu', { x: 0, duration: 0.4, ease: 'power3.out' })
  .from('.menu-item', { opacity: 0, x: -10, stagger: 0.05 }, '-=0.2')
  // les items arrivent légèrement après → follow through
  .from('.menu-decoration', { opacity: 0, scale: 0.8 }, '<0.1');
```

**3. Squash & Stretch**
```javascript
// Compression à l'impact, étirement en mouvement
gsap.to('.ball', {
  y: 300, duration: 0.8, ease: 'myBounce',
});
gsap.to('.ball', {
  scaleX: 1.3, scaleY: 0.7,
  ease: 'myBounce-squash',
  duration: 0.8,
  transformOrigin: 'center bottom',
});
```

**4. Easing Psychology**

| Easing | Émotion | Usage |
|---|---|---|
| `linear` | Mécanique, robotique | Loaders, barres de progression |
| `power2.out` | Naturel, confortable | Entrées standard |
| `expo.out` | Réactif, moderne | Interfaces tech premium |
| `back.out` | Vivant, confiant | CTAs, boutons importants |
| `elastic.out` | Joyeux, physique | Feedbacks positifs |
| `bounce.out` | Fun, ludique | Jeux, notifications |
| `power4.inOut` | Cinématique | Transitions de page |
| `sine.inOut` | Doux, organique | Loops, respiration |

**5. Visual Hierarchy**
```javascript
// Ce qui est le plus important arrive en PREMIER
// Les éléments de support arrivent APRÈS
const tl = gsap.timeline();
tl
  .from('.main-headline', { opacity: 0, y: 60, duration: 1 })  // ← le plus important
  .from('.supporting-text', { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
  .from('.cta-primary', { opacity: 0, scale: 0.9, duration: 0.5 }, '-=0.3')
  .from('.secondary-links', { opacity: 0, stagger: 0.05 }, '-=0.2');
  // Les éléments secondaires arrivent en dernier et plus discrètement
```

**6. Cinematic Timing**
```javascript
// Durées de référence pour UI moderne :
const TIMING = {
  microinteraction:  '80-150ms',   // hover, click feedback
  transition:        '200-400ms',  // éléments UI (modal, dropdown)
  reveal:            '400-700ms',  // entrée d'éléments de contenu
  pageTransition:    '500-800ms',  // changement de page
  heroAnimation:     '800-1200ms', // hero sections
  cinematic:         '1000ms+',    // effets expressifs intentionnels
};
// Au-delà de 700ms pour de l'UI → l'utilisateur attend → frustration
```

**7. Visual Rhythm**
```javascript
// Stagger = rythme visuel. Varie l'intensité selon l'impact souhaité.
// Stagger rapide (0.03-0.06s) → liste dense, naturel
// Stagger moyen (0.08-0.12s) → cards, éléments distincts
// Stagger lent  (0.15-0.25s) → highlight, mise en scène

// Le rythme vient aussi du type de stagger
stagger: { from: 'center', amount: 0.5 } // explosion depuis le centre
stagger: { from: 'random', amount: 0.4 } // chaos contrôlé
```

**8. Spatial Continuity**
```javascript
// Les éléments entrent depuis la direction logique
// Menu latéral gauche → éléments entrent de gauche
// Modal du bas → slide up
// Dropdown → descend depuis le trigger
// Notification → vient du coin où elle est

gsap.from('.left-sidebar', { x: '-100%', duration: 0.4, ease: 'power3.out' });
gsap.from('.bottom-sheet',  { y: '100%',  duration: 0.5, ease: 'power3.out' });
gsap.from('.top-dropdown',  { y: -10, opacity: 0, duration: 0.2 });
```

**9. Motion Storytelling**
```javascript
// Chaque animation doit RACONTER quelque chose
// Pas juste "apparaître" — mais "d'où vient cet élément ?"

// ❌ Sans intention
gsap.from('.product', { opacity: 0, duration: 0.5 });

// ✅ Avec intention — le produit "arrive" du bas comme s'il était soulevé
gsap.from('.product', {
  opacity: 0, y: 40, rotation: -2, scale: 0.97,
  duration: 0.7, ease: 'power3.out',
});
// La légère rotation + scale donne un sentiment de perspective 3D
```

**10. UI Feedback Psychology**
```javascript
// Chaque action doit avoir une réponse visuelle immédiate
// Le cerveau a besoin de confirmation (<100ms)

// Click : compression immédiate → expansion
// Success : vert + scale up + bounce
// Error : shake horizontal rapide
// Loading : loop fluide

// Error shake
gsap.to('.input-error', {
  x: [0, -10, 10, -8, 8, -4, 4, 0],
  duration: 0.5,
  ease: 'none',
});
// Ou avec keyframes
gsap.to('.input-error', {
  keyframes: [
    { x: -10, duration: 0.08 },
    { x:  10, duration: 0.08 },
    { x:  -6, duration: 0.08 },
    { x:   6, duration: 0.08 },
    { x:   0, duration: 0.08 },
  ],
});
```

---

### Durées de référence (standards UX)

| Interaction | Durée recommandée | Note |
|---|---|---|
| Hover feedback | 150-250ms | Entrée rapide, sortie légèrement plus longue |
| Click feedback | 80-150ms | Doit sembler instantané |
| Dropdown / tooltip | 150-200ms | Rapide mais lisible |
| Modal open | 250-350ms | Assez rapide, ease out |
| Modal close | 200-280ms | Légèrement plus rapide que l'ouverture |
| Page transition | 400-600ms | Cinématique mais pas lent |
| Scroll reveal | 500-800ms | Plus large pour laisser le temps de lire |
| Hero animation | 800-1200ms | Expressif, intentionnel |
| Loader screen | 600-1000ms | Selon le temps de chargement réel |

---

<a id="partie-14-patterns"></a>
## PARTIE 14 — PATTERNS MOTION PREMIUM

### Page Reveal System — Awwwards level

```javascript
// Pattern : loader → split overlay → reveal du contenu

class PageReveal {
  constructor() {
    this.overlay    = document.querySelector('.page-overlay');
    this.content    = document.querySelector('.page-content');
    this.isRevealed = false;
  }

  async play() {
    if (this.isRevealed) return;

    const tl = gsap.timeline();
    tl
      // Overlay sort en diagonale
      .to(this.overlay, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
        duration: 0.8, ease: 'power4.inOut',
      })
      // Contenu entre depuis le bas
      .from(this.content, {
        y: 40, opacity: 0, duration: 0.6, ease: 'power2.out',
      }, '-=0.2')
      // Stagger sur les enfants
      .from(this.content.querySelectorAll('[data-reveal]'), {
        opacity: 0, y: 30, stagger: 0.08, duration: 0.6,
      }, '-=0.3');

    this.isRevealed = true;
    return tl;
  }
}
```

---

### Stagger Orchestration System

```javascript
// Hiérarchie en couches — chaque "layer" a son propre timing
function orchestrateSection(section) {
  const q = gsap.utils.selector(section);

  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top 70%', once: true },
  });

  tl
    // Layer 1 : éléments de fond (backgrounds, décorations)
    .from(q('[data-layer="bg"]'), {
      opacity: 0, scale: 1.05, duration: 1, ease: 'power1.out',
    }, 0)
    // Layer 2 : contenu principal
    .from(q('[data-layer="main"]'), {
      opacity: 0, y: 50, duration: 0.8, ease: 'power3.out',
    }, 0.2)
    // Layer 3 : éléments secondaires
    .from(q('[data-layer="secondary"]'), {
      opacity: 0, y: 20, stagger: 0.06, duration: 0.5,
    }, 0.5)
    // Layer 4 : accents, décorations finales
    .from(q('[data-layer="accent"]'), {
      opacity: 0, scale: 0.8, stagger: 0.04, duration: 0.3, ease: 'back.out',
    }, 0.7);

  return tl;
}
// HTML : <div data-layer="main">, <span data-layer="accent">
```

---

### Kinetic Typography

```javascript
// Texte qui "respire" et réagit
function kineticTitle(element) {
  const split = new SplitText(element, { type: 'chars' });

  // Animation initiale
  gsap.from(split.chars, {
    opacity: 0,
    y: 80,
    rotateX: -90,
    stagger: { amount: 0.6, from: 'start' },
    duration: 0.8,
    ease: 'back.out(2)',
    transformOrigin: '0% 50% -50',
  });

  // Hover : chaque lettre réagit à la proximité du curseur
  document.addEventListener('mousemove', e => {
    split.chars.forEach(char => {
      const rect = char.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const maxDist = 100;

      if (dist < maxDist) {
        const strength = (1 - dist / maxDist) * 25;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
        gsap.to(char, {
          x: Math.cos(angle) * strength,
          y: Math.sin(angle) * strength,
          duration: 0.3, ease: 'power2.out', overwrite: true,
        });
      } else {
        gsap.to(char, {
          x: 0, y: 0,
          duration: 0.6, ease: 'elastic.out(1, 0.3)', overwrite: true,
        });
      }
    });
  });
}
```

---

### Scroll Storytelling System

```javascript
// Section narrative — le contenu se révèle avec le scroll
function createScrollStory(section) {
  const steps = gsap.utils.toArray('.story-step', section);
  const visual = section.querySelector('.story-visual');

  const masterTl = gsap.timeline();

  steps.forEach((step, i) => {
    const stepTl = gsap.timeline();
    const isLast = i === steps.length - 1;

    stepTl
      // Texte entre
      .from(step.querySelectorAll('.step-line'), {
        y: '110%', duration: 0.5, stagger: 0.08,
        ease: 'power3.out',
      })
      // Visuel change (si pas dernier)
      .to(visual, {
        opacity: 0, scale: 0.95, duration: 0.3,
        onComplete: () => {
          visual.dataset.step = i;
          visual.style.backgroundImage = `url(/story-${i}.jpg)`;
        },
      }, '<0.3')
      .to(visual, { opacity: 1, scale: 1, duration: 0.4 }, '>');

    masterTl.add(stepTl);
    if (!isLast) masterTl.to({}, { duration: 0.3 }); // pause entre étapes
  });

  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: `+=${steps.length * 600}`,
    pin: true, scrub: 1,
    animation: masterTl,
  });
}
```

---

### Cinematic Page Transition

```javascript
// Transition "rideau" cinématique entre pages
const transitions = {
  curtainDown(onComplete) {
    const tl = gsap.timeline({ onComplete });
    tl
      .set('.curtain', { scaleY: 0, transformOrigin: 'top' })
      .to('.curtain', { scaleY: 1, duration: 0.5, ease: 'power4.in' })
      .to('.current-page', { opacity: 0, duration: 0.2 }, '<0.3');
    return tl;
  },

  curtainUp(onComplete) {
    const tl = gsap.timeline({ onComplete });
    tl
      .set('.curtain', { scaleY: 1, transformOrigin: 'bottom' })
      .to('.curtain', { scaleY: 0, duration: 0.6, ease: 'power4.out', delay: 0.1 })
      .from('.new-page', { opacity: 0, duration: 0.3 }, '<0.4');
    return tl;
  },
};
```

---

### Smooth Reveal Architecture

```javascript
// Système de révélation déclaratif — zéro JS dans les composants
// HTML : <div data-anim="fade-up" data-delay="0.2" data-duration="0.8">

function initRevealSystem() {
  const animations = {
    'fade-up':    el => ({ from: { opacity: 0, y: 50 } }),
    'fade-down':  el => ({ from: { opacity: 0, y: -50 } }),
    'fade-left':  el => ({ from: { opacity: 0, x: -50 } }),
    'fade-right': el => ({ from: { opacity: 0, x: 50 } }),
    'scale-up':   el => ({ from: { opacity: 0, scale: 0.85 } }),
    'clip-up':    el => ({ from: { clipPath: 'inset(100% 0% 0% 0%)' } }),
  };

  gsap.utils.toArray('[data-anim]').forEach(el => {
    const type     = el.dataset.anim;
    const delay    = parseFloat(el.dataset.delay || 0);
    const duration = parseFloat(el.dataset.duration || 0.7);
    const config   = animations[type]?.(el);
    if (!config) return;

    gsap.from(el, {
      ...config.from,
      duration, delay,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}
```

---

### Master Timeline Architecture

```javascript
// Pattern pour les grandes landing pages — tout orchestré en une timeline
class LandingPageOrchestrator {
  constructor() {
    this.master = gsap.timeline({ paused: true });
    this.sections = new Map();
  }

  register(name, timelineFn, position = '>') {
    const tl = timelineFn();
    this.master.add(tl, position);
    this.sections.set(name, tl);
    return this;
  }

  seek(name) {
    const tl = this.sections.get(name);
    if (tl) this.master.seek(this.master.labels[name] || 0);
  }

  init() {
    this.master.play();
    return this;
  }
}

// Usage
const page = new LandingPageOrchestrator();
page
  .register('loader',   createLoaderTimeline)
  .register('nav',      createNavTimeline)
  .register('hero',     createHeroTimeline)
  .register('features', createFeaturesTimeline, '+=0.2')
  .init();
```

---

<a id="partie-15-svg"></a>
## PARTIE 15 — SVG AVANCÉ

### ViewBox & Coordinate System

```
SVG a son propre système de coordonnées.
viewBox="0 0 100 100" → grille 100×100 unités, peu importe le CSS width/height
→ les animations en unités SVG sont automatiquement responsives

<svg viewBox="0 0 400 300">  ← espace de travail interne
  <circle cx="200" cy="150" r="50"/>  ← coordonnées relatives au viewBox
</svg>
```

### `transformBox` et `transformOrigin` en SVG

```javascript
// PROBLÈME : transformOrigin en SVG est relatif au SVG, pas à l'élément
// Un cercle à cx=200 avec transformOrigin:"center" → centre du SVG, pas du cercle

// ✅ Solution : transformBox
gsap.to('#my-circle', {
  rotation: 360,
  transformOrigin: 'center center',
  transformBox: 'fill-box', // ← relatif à la bounding box de L'ÉLÉMENT
  duration: 2,
  repeat: -1,
  ease: 'none',
});

// transformBox: 'fill-box'    → bbox de l'élément (comportement CSS)
// transformBox: 'stroke-box'  → bbox avec stroke
// transformBox: 'view-box'    → viewport SVG (défaut SVG)
```

### Animation d'attributs SVG

```javascript
// GSAP peut animer les attributs SVG directement via attr: {}
gsap.to('#circle', {
  attr: {
    cx: 300,
    cy: 200,
    r: 80,
    'fill-opacity': 0.5,
    'stroke-width': 4,
  },
  duration: 1,
});

// strokeDashoffset — tracé manuel (sans DrawSVGPlugin)
const path = document.querySelector('#my-path');
const length = path.getTotalLength();

gsap.set(path, {
  strokeDasharray: length,
  strokeDashoffset: length,
});

gsap.to(path, {
  strokeDashoffset: 0,
  duration: 2,
  ease: 'power2.inOut',
});
```

### SVG Masking & ClipPath

```javascript
// Image révélée par un mask SVG animé
// SVG : <clipPath id="reveal-mask"><rect id="mask-rect" .../></clipPath>
// Image : <image clip-path="url(#reveal-mask)" .../>

gsap.from('#mask-rect', {
  attr: { width: 0 },
  duration: 1.2,
  ease: 'power3.inOut',
  scrollTrigger: { trigger: '.image-container', start: 'top 75%', once: true },
});
```

### SVG Morphing (MorphSVGPlugin)

```javascript
// CONTRAINTE IMPORTANTE :
// Les paths doivent avoir le même nombre de points pour un morph propre
// MorphSVGPlugin gère ça automatiquement (subDivide interne)

gsap.to('#star', {
  morphSVG: '#circle',
  duration: 1, ease: 'power2.inOut',
});

// Boucle de morphing
const shapes = ['#shape-a', '#shape-b', '#shape-c', '#shape-d'];
let i = 0;

function morphLoop() {
  i = (i + 1) % shapes.length;
  gsap.to(shapes[0], {
    morphSVG: shapes[i],
    duration: 0.8, ease: 'power2.inOut',
    onComplete: () => setTimeout(morphLoop, 800),
  });
}
morphLoop();
```

### SVG vs Canvas vs WebGL

| | SVG | Canvas | WebGL |
|---|---|---|---|
| DOM accessible | ✅ | ❌ | ❌ |
| Scalable | ✅ | ❌ (bitmap) | ✅ |
| Interactions | ✅ Natif | ⚠️ Manuel | ❌ |
| Morphing | ✅ MorphSVG | ⚠️ | ⚠️ |
| Performance (peu d'éléments) | ✅ | ✅ | ✅ |
| Performance (beaucoup) | ❌ DOM lourd | ✅ | ✅✅ |
| 3D natif | ❌ | ❌ | ✅ |
| Particules (1000+) | ❌ | ✅ | ✅✅ |
| Filtres/effets | ✅ SVG filters | ⚠️ | ✅ Shaders |

### SVG Performance

```javascript
// ✅ Animer des attributs SVG (cx, cy, r) → Paint uniquement
// ✅ Animer transform via GSAP → Composite
// ❌ Animer fill, stroke-width sur beaucoup d'éléments → Paint sur tout

// Pour les SVG complexes (illustrations, logos) :
// → Grouper les éléments animés en <g> séparés
// → Chaque groupe = sa propre layer GPU

// ✅ Forcer une layer GPU sur un groupe SVG
document.querySelector('#animated-group').style.willChange = 'transform';

// Responsive SVG
// → Ne jamais animer en px si le SVG est responsive
// → Utiliser des valeurs relatives aux unités SVG
gsap.to('#el', {
  attr: { cx: '+=50' }, // relatif, pas absolu
});
```

---

<a id="partie-16-enterprise"></a>
## PARTIE 16 — ARCHITECTURE ENTERPRISE

### Animation Registry

```javascript
// animations/registry.js
// Source centrale de toutes les animations actives

class AnimationRegistry {
  #animations = new Map();
  #scrollTriggers = new Set();

  register(key, tween, metadata = {}) {
    if (this.#animations.has(key)) {
      this.#animations.get(key).instance.kill();
    }
    this.#animations.set(key, { instance: tween, metadata, createdAt: Date.now() });
    return tween;
  }

  registerScrollTrigger(st) {
    this.#scrollTriggers.add(st);
    return st;
  }

  kill(key) {
    const entry = this.#animations.get(key);
    if (entry) { entry.instance.kill(); this.#animations.delete(key); }
  }

  killAll() {
    this.#animations.forEach(({ instance }) => instance.kill());
    this.#animations.clear();
    this.#scrollTriggers.forEach(st => st.kill());
    this.#scrollTriggers.clear();
  }

  getActive() {
    return [...this.#animations.entries()]
      .filter(([, { instance }]) => instance.isActive());
  }

  // Debug
  inspect() {
    console.table([...this.#animations.entries()].map(([key, { instance, createdAt }]) => ({
      key, progress: instance.progress(), active: instance.isActive(), age: Date.now() - createdAt,
    })));
  }
}

export const animRegistry = new AnimationRegistry();
```

---

### Animation Controller Pattern

```javascript
// Pattern Controller — encapsule le cycle de vie d'un ensemble d'animations

class SectionAnimationController {
  #tl = null;
  #interactions = [];
  #scrollTriggers = [];
  #isDestroyed = false;

  constructor(container, options = {}) {
    this.container = container;
    this.options   = options;
    this.q         = gsap.utils.selector(container);
  }

  init() {
    if (this.#isDestroyed) return;
    this.#tl = this.#buildTimeline();
    this.#setupInteractions();
    return this;
  }

  #buildTimeline() {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: this.container,
        start: this.options.start || 'top 75%',
        once: true,
      },
    });
    // → à surcharger dans les sous-classes
    return tl;
  }

  #setupInteractions() {
    // → à surcharger dans les sous-classes
  }

  pause()   { this.#tl?.pause(); }
  resume()  { this.#tl?.resume(); }
  restart() { this.#tl?.restart(); }

  destroy() {
    this.#tl?.kill();
    this.#scrollTriggers.forEach(st => st.kill());
    this.#interactions.forEach(cleanup => cleanup());
    this.#isDestroyed = true;
  }
}

// Spécialisation pour une section concrète
class HeroController extends SectionAnimationController {
  #buildTimeline() {
    const tl = super.#buildTimeline();
    tl
      .from(this.q('.hero-title'), { opacity: 0, y: 60, duration: 1 })
      .from(this.q('.hero-cta'),   { opacity: 0, scale: 0.9 }, '-=0.3');
    return tl;
  }
}
```

---

### Animation Presets System

```javascript
// animations/presets.js — bibliothèque de "blocs" réutilisables

export const PRESETS = {
  // Entrées
  fadeUp:   (el, opts = {}) => gsap.from(el, { opacity: 0, y: 40, duration: 0.7, ease: 'power2.out', ...opts }),
  fadeDown: (el, opts = {}) => gsap.from(el, { opacity: 0, y: -40, ...opts }),
  scaleIn:  (el, opts = {}) => gsap.from(el, { opacity: 0, scale: 0.85, duration: 0.6, ease: 'back.out', ...opts }),
  clipUp:   (el, opts = {}) => gsap.from(el, { clipPath: 'inset(100% 0 0 0)', duration: 0.8, ease: 'power3.out', ...opts }),

  // Sorties
  fadeOut:   (el, opts = {}) => gsap.to(el, { opacity: 0, duration: 0.3, ...opts }),
  slideOut:  (el, dir = 'left', opts = {}) => gsap.to(el, {
    x: dir === 'left' ? '-100%' : '100%', duration: 0.4, ease: 'power3.in', ...opts,
  }),

  // Interactions
  hoverLift: (el, opts = {}) => {
    const enter = () => gsap.to(el, { y: -6, scale: 1.03, duration: 0.3, ease: 'power2.out', overwrite: true, ...opts });
    const leave = () => gsap.to(el, { y: 0, scale: 1, duration: 0.4, ease: 'power2.inOut', overwrite: true });
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    return () => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); };
  },
};

// Usage
PRESETS.fadeUp('.hero-title');
PRESETS.clipUp('.hero-image', { delay: 0.2 });
const cleanup = PRESETS.hoverLift(card);
```

---

### Animation Design Tokens

```javascript
// Pont entre design et code — les tokens viennent du design system

// design-tokens.json (généré par Figma/Style Dictionary)
const motionTokens = {
  duration: {
    'speed-1': 0.1,    // micro
    'speed-2': 0.2,    // fast
    'speed-3': 0.4,    // normal
    'speed-4': 0.6,    // medium
    'speed-5': 0.8,    // slow
    'speed-6': 1.2,    // xslow
  },
  easing: {
    'ease-out-1': 'power1.out',
    'ease-out-2': 'power2.out',   // default
    'ease-out-3': 'power3.out',   // expressive
    'ease-in-out': 'power2.inOut',
    'ease-spring': 'back.out(1.7)',
    'ease-elastic': 'elastic.out(1, 0.3)',
  },
  stagger: {
    'stagger-tight': 0.04,
    'stagger-normal': 0.08,
    'stagger-loose': 0.15,
  },
};

// Synchronisé avec config.js
// → quand le design change un token → le code suit automatiquement
```

---

### Route Change Cleanup (SPA)

```javascript
// router/animationCleanup.js
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animRegistry } from './registry';

export function onRouteLeave() {
  // 1. Kill toutes les animations actives
  animRegistry.killAll();

  // 2. Kill tous les ScrollTriggers
  ScrollTrigger.getAll().forEach(st => st.kill());
  ScrollTrigger.clearScrollMemory();

  // 3. Reset la scroll position mémorisée
  window.scrollTo(0, 0);
}

export function onRouteEnter() {
  // 1. Refresh après que le nouveau DOM est rendu
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  // 2. Rejoue les animations d'entrée de la nouvelle page
  initPageAnimations();
}

// Intégration Next.js App Router
// app/layout.js → useEffect sur usePathname()
```

---

<a id="partie-17-ecosystem"></a>
## PARTIE 17 — ÉCOSYSTÈME MODERNE

### Lenis + ScrollTrigger — Le combo standard 2026

```javascript
// Lenis = scroll inertie natif-like. ScrollTrigger = animations au scroll.
// Ils doivent être synchronisés.

import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 2,
});

// Connecter Lenis au ticker GSAP (pas un rAF séparé)
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0); // désactiver le lagSmoothing GSAP avec Lenis

// Synchroniser ScrollTrigger avec Lenis
lenis.on('scroll', ScrollTrigger.update);

// Ou via la méthode officielle
lenis.on('scroll', ({ scroll, limit, velocity, direction, progress }) => {
  ScrollTrigger.update();
});
```

---

### GSAP + Next.js App Router

```javascript
// app/providers.jsx — wrapper côté client
'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AnimationProvider({ children }) {
  useEffect(() => {
    // Refresh après hydration complète
    ScrollTrigger.refresh();
    return () => {
      // Cleanup global en unmount (rare en App Router)
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return <>{children}</>;
}

// Problème React Server Components :
// GSAP NE PEUT PAS être utilisé dans un RSC (pas de window)
// → Toujours dans des Client Components ('use client')
// → Les animations dans des useLayoutEffect de client components
// → Les RSC fournissent les données, les CC font les animations
```

---

### GSAP vs Solutions Natives Modernes

| Besoin | GSAP | CSS Scroll Timeline | WAAPI | View Transitions API |
|---|---|---|---|---|
| Scroll animations | ✅ ScrollTrigger | ✅ Natif (support partiel) | ❌ | ❌ |
| Page transitions | ✅ | ❌ | ❌ | ✅ Natif Chrome 111+ |
| Séquençage | ✅ Timeline | ❌ | ⚠️ Promises | ❌ |
| Easing avancé | ✅ | ⚠️ linear() Chrome 117+ | ⚠️ | ❌ |
| Pause/Seek/Reverse | ✅ | ❌ | ✅ | ❌ |
| Bundle size | ~30kb | 0kb | 0kb | 0kb |
| Support mobile | ✅ | ⚠️ | ✅ | ⚠️ |
| React integration | ✅ context() | ⚠️ | ⚠️ | ⚠️ |

**Stratégie hybride recommandée 2026** :
```
Hover / micro-interactions simples  → CSS transitions (0kb)
Animations d'entrée simples         → CSS @keyframes (0kb)
Page transitions (Chrome 111+)      → View Transitions API + GSAP fallback
Scroll reveal complexe              → GSAP + ScrollTrigger
Tout ce qui est séquencé/contrôlé  → GSAP Timeline
```

---

### View Transitions API + GSAP

```javascript
// Progresssive enhancement : natif si dispo, GSAP sinon
function navigateTo(href) {
  if (!document.startViewTransition) {
    // Fallback GSAP
    gsap.to('.page', {
      opacity: 0, y: -20, duration: 0.3,
      onComplete: () => window.location.assign(href),
    });
    return;
  }

  // View Transitions natif (Chrome 111+)
  document.startViewTransition(async () => {
    await fetch(href); // prefetch si nécessaire
    // React/Vue router navigate ici
  });
}
```

---

### GSAP + Motion One (hybride)

```javascript
// Motion One = API WAAPI légère (<3kb)
// Utilise GSAP pour le complexe, Motion One pour le simple
import { animate, stagger } from 'motion';

// Motion One : idéal pour les animations simples/répétées
animate('.dots', { opacity: [0, 1] }, {
  duration: 0.5, delay: stagger(0.1), repeat: Infinity, direction: 'alternate',
});

// GSAP : pour tout ce qui est séquencé/complexe/scroll
const tl = gsap.timeline({ scrollTrigger: { /* ... */ } });
tl.from('.hero', { opacity: 0, y: 60, duration: 1 });
```

---

<a id="partie-18-antipatterns"></a>
## PARTIE 18 — ANTI-PATTERNS

### Ce qui rend une animation mauvaise

| Anti-Pattern | Symptôme | Solution |
|---|---|---|
| **Over-animation** | Tout bouge tout le temps | Moins d'animations, plus d'intention |
| **Durée excessive** | L'user attend pour avancer | UI < 600ms, rare exception > 800ms |
| **Easing linéaire partout** | Semble robotique, fait vieux | `power2.out` minimum |
| **Stagger trop fort** | Semble lent, impatientant | `amount: 0.3-0.6` max |
| **Scroll hijacking abusif** | Désorientation, perte de contrôle | Toujours laisser le scroll natif accessible |
| **Animation décorative sans sens** | Distraction du contenu | Chaque animation doit avoir une raison |
| **Incohérence des durées** | Semble "fait main" | `config.js` + design tokens |
| **Pas de hiérarchie** | Tout arrive ensemble | Orchestration, layering |
| **Mobile overload** | Freeze, batterie drainée | Animations simples sur mobile |
| **Pas de `prefers-reduced-motion`** | Inaccessible | Dans `core.js`, obligatoire |
| **Animations bloquantes** | L'user ne peut pas scroller/cliquer | Jamais bloquer l'interaction |
| **Transitions incohérentes** | UX chaotique | Même easing sur les mêmes types d'actions |

---

### Scroll Hijacking — Règles strictes

```javascript
// ❌ Scroll hijacking abusif
Observer.create({
  preventDefault: true,         // bloque le scroll natif ENTIÈREMENT
  // → l'user ne peut pas quitter la section avec le clavier
  // → désorientation totale sur mobile
});

// ✅ Acceptable
// → uniquement sur des sections dédiées (fullpage slider)
// → toujours un moyen de passer (keyboard, skip)
// → jamais sur toute la page
// → toujours désactivé sur mobile

Observer.create({
  target: '#slider-section',  // limité à une zone
  preventDefault: true,
  // Sur mobile :
  enabled: !window.matchMedia('(max-width: 768px)').matches,
});
```

---

### Animation Fatigue

```javascript
// ❌ Trop d'animations → l'user est fatigué avant d'avoir lu le contenu

// Chaque section a une animation en scroll
// Chaque hover a une animation complexe
// Chaque click a une animation
// Le curseur custom fait des effets sur chaque élément
// Les textes se révèlent lettre par lettre partout
// → RÉSULTAT : sensation de spectacle au détriment de l'usage

// ✅ Règle : moins mais mieux
// → Reserve les animations impressionnantes pour les moments clés (hero, CTA)
// → Simplifie au fur et à mesure qu'on descend dans la page
// → Les animations de scroll en bas de page doivent être plus discrètes
// → 1-2 animations premium > 10 animations ordinaires
```

---

### Motion sans Intention

```javascript
// ❌ Animer parce qu'on peut
gsap.from('.footer-logo', {
  rotation: 720, scale: 0, opacity: 0, duration: 2,
  ease: 'elastic.out', // dans un footer...
});

// ✅ Animer parce que ça a du sens
gsap.from('.footer-logo', {
  opacity: 0, y: 10,
  duration: 0.4, ease: 'power2.out',
  scrollTrigger: { trigger: 'footer', start: 'top 90%', once: true },
});
// Subtil, rapide, discret → correspond au rôle du footer
```

---

<a id="partie-19-recipes"></a>
## PARTIE 19 — ANIMATION RECIPES

### Magnetic Button

```javascript
function magneticButton(selector, strength = 0.35) {
  gsap.utils.toArray(selector).forEach(btn => {
    const inner = btn.querySelector('.btn-inner') || btn;

    btn.addEventListener('mousemove', e => {
      const rect  = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) * strength;
      const y = (e.clientY - rect.top  - rect.height / 2) * strength;
      gsap.to(btn,   { x, y, duration: 0.3, ease: 'power2.out', overwrite: true });
      gsap.to(inner, { x: x * 0.3, y: y * 0.3, duration: 0.4 }); // effet de profondeur
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn,   { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)', overwrite: true });
      gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
}
```

---

### Infinite Marquee

```javascript
function infiniteMarquee(selector, speed = 50) {
  const track = document.querySelector(selector);
  const items = track.children;
  const totalWidth = [...items].reduce((w, el) => w + el.offsetWidth, 0);

  // Duplique le contenu pour le seamless loop
  track.innerHTML += track.innerHTML;

  gsap.to(track, {
    x: -totalWidth,
    duration: totalWidth / speed,
    ease: 'none',
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize(x => parseFloat(x) % totalWidth),
    },
  });

  // Pause on hover
  track.addEventListener('mouseenter', () => gsap.globalTimeline.pause());
  track.addEventListener('mouseleave', () => gsap.globalTimeline.resume());
}
```

---

### Text Reveal avec Mask (SplitText)

```javascript
function textRevealMask(elements, options = {}) {
  const { stagger = 0.1, duration = 0.8, start = 'top 85%' } = options;

  gsap.utils.toArray(elements).forEach(el => {
    const split = new SplitText(el, { type: 'lines' });

    split.lines.forEach(line => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'overflow:hidden; display:block;';
      line.parentNode.insertBefore(wrap, line);
      wrap.appendChild(line);
    });

    gsap.from(split.lines, {
      y: '105%',
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start, once: true },
      onComplete: () => split.revert(),
    });
  });
}
```

---

### Card Tilt 3D

```javascript
function card3DTilt(selector, intensity = 15) {
  gsap.utils.toArray(selector).forEach(card => {
    const shine = card.querySelector('.card-shine');

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 à 0.5
      const yNorm = (e.clientY - rect.top)  / rect.height - 0.5;

      gsap.to(card, {
        rotationY:  xNorm * intensity,
        rotationX: -yNorm * intensity,
        transformPerspective: 800,
        transformOrigin: 'center center',
        duration: 0.4, ease: 'power2.out', overwrite: true,
      });

      if (shine) {
        gsap.to(shine, {
          opacity: 0.15,
          x: xNorm * 100 + '%',
          y: yNorm * 100 + '%',
          duration: 0.4,
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationY: 0, rotationX: 0,
        duration: 0.7, ease: 'elastic.out(1, 0.4)', overwrite: true,
      });
      if (shine) gsap.to(shine, { opacity: 0, duration: 0.4 });
    });
  });
}
```

---

### Smooth Image Parallax

```javascript
function smoothParallax(selector, depth = 0.3) {
  gsap.utils.toArray(selector).forEach(section => {
    const img = section.querySelector('img, .parallax-img');
    if (!img) return;

    gsap.to(img, {
      yPercent: depth * 30,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}
// HTML : <section class="parallax-section"><img ...></section>
```

---

### Scroll-Controlled Counter

```javascript
function animateCounters(selector) {
  gsap.utils.toArray(selector).forEach(el => {
    const target  = parseFloat(el.dataset.target);
    const prefix  = el.dataset.prefix  || '';
    const suffix  = el.dataset.suffix  || '';
    const decimal = parseInt(el.dataset.decimal) || 0;
    const obj     = { value: 0 };

    gsap.to(obj, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate() {
        el.textContent = prefix + obj.value.toFixed(decimal).toLocaleString('fr-FR') + suffix;
      },
      scrollTrigger: {
        trigger: el, start: 'top 80%', once: true,
      },
    });
  });
}
// HTML : <span data-target="24847" data-suffix="+" class="counter">0</span>
```

---

### Page Transition System

```javascript
// transitions/PageTransitionManager.js
class PageTransitionManager {
  #overlay;
  #isTransitioning = false;

  constructor(overlaySelector = '.page-overlay') {
    this.#overlay = document.querySelector(overlaySelector);
    this.#initLinks();
  }

  #initLinks() {
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="/"]');
      if (!link || this.#isTransitioning) return;
      e.preventDefault();
      this.transitionTo(link.href);
    });
  }

  transitionTo(href) {
    if (this.#isTransitioning) return;
    this.#isTransitioning = true;

    gsap.timeline({ onComplete: () => window.location.assign(href) })
      .set(this.#overlay, { yPercent: 100, display: 'block' })
      .to(this.#overlay, { yPercent: 0, duration: 0.5, ease: 'power3.inOut' });
  }

  reveal() {
    this.#isTransitioning = false;
    gsap.to(this.#overlay, {
      yPercent: -100, duration: 0.6, ease: 'power3.inOut', delay: 0.1,
      onComplete: () => gsap.set(this.#overlay, { display: 'none' }),
    });
  }
}

export const pageTransitions = new PageTransitionManager();
window.addEventListener('load', () => pageTransitions.reveal());
```

---

### Smooth Cursor System

```javascript
function initSmoothCursor() {
  const cursor = document.querySelector('.cursor');
  const dot    = document.querySelector('.cursor-dot');

  if (!cursor || window.matchMedia('(hover: none)').matches) return;

  const cx = gsap.quickTo(cursor, 'x', { duration: 0.5, ease: 'power3.out' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.5, ease: 'power3.out' });
  const dx = gsap.quickTo(dot,    'x', { duration: 0 });
  const dy = gsap.quickTo(dot,    'y', { duration: 0 });

  window.addEventListener('mousemove', ({ clientX: x, clientY: y }) => {
    cx(x); cy(y); dx(x); dy(y);
  });

  // Système d'états déclaratif
  const setCursor = (state) => {
    const states = {
      default: { scale: 1, mixBlendMode: 'normal' },
      link:    { scale: 2.5, mixBlendMode: 'difference' },
      text:    { scale: 0.3, backgroundColor: '#fff' },
      drag:    { scale: 3, opacity: 0.5 },
    };
    gsap.to(cursor, { duration: 0.3, overwrite: true, ...states[state] });
  };

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => setCursor('link'));
    el.addEventListener('mouseleave', () => setCursor('default'));
  });
  document.querySelectorAll('p, span, h1, h2, h3').forEach(el => {
    el.addEventListener('mouseenter', () => setCursor('text'));
    el.addEventListener('mouseleave', () => setCursor('default'));
  });
}
```

---

<a id="partie-20-debug"></a>
## PARTIE 20 — DEBUGGING & AUDIT

### DevTools — Workflow de debugging animation

```
1. PAINT FLASHING (Chrome → DevTools → More Tools → Rendering → Paint flashing)
   → Zones rouge = repaints = animer top/left/width/height = ❌

2. LAYER BORDERS (même menu → Layer borders)
   → Chaque layer GPU = couleur différente
   → Trop de layers = mémoire GPU gaspillée
   → Pas assez = compositor thread pas utilisé

3. FPS METER (même menu → Frame Rendering Stats)
   → 60fps stable = ✅ | drops = optimiser

4. PERFORMANCE TAB
   → Record → scroll/animer → Stop
   → Frames longues (rouge) = jank
   → "Recalculate Style" fréquent = trop de changements CSS
   → "Layout" fréquent = layout thrashing
   → Long tasks > 50ms = bloque le main thread
```

---

### GSAP Debug Tools

```javascript
// ─── Slow motion global ─────────────────────────────────
gsap.globalTimeline.timeScale(0.1); // 10x plus lent

// ─── Inspecter toutes les animations actives ────────────
const active = gsap.globalTimeline.getChildren(true, true, true);
active.forEach(a => {
  console.log('Target:', a.targets());
  console.log('Progress:', a.progress());
  console.log('Duration:', a.duration());
  console.log('Paused:', a.paused());
});

// ─── Inspecter ScrollTriggers ───────────────────────────
ScrollTrigger.getAll().forEach(st => {
  console.log({
    trigger:  st.trigger,
    start:    st.start,
    end:      st.end,
    progress: st.progress,
    active:   st.isActive,
  });
});

// ─── Valeur actuelle d'une propriété ────────────────────
gsap.getProperty('.el', 'x');        // nombre
gsap.getProperty('.el', 'opacity');  // nombre

// ─── GSDevTools (Club) ──────────────────────────────────
import { GSDevTools } from 'gsap/GSDevTools';
gsap.registerPlugin(GSDevTools);
GSDevTools.create(); // interface visuelle de toutes les timelines
// → scrubber interactif, contrôle vitesse, play/pause visuel
```

---

### Safari & iOS Issues

| Bug | Symptôme | Solution |
|---|---|---|
| `position: fixed` + transform | Éléments positionnés incorrectement | `translateZ(0)` sur le parent |
| Scroll momentum iOS | ScrollTrigger déclenche au mauvais moment | `ScrollTrigger.normalizeScroll(true)` |
| Backdrop-filter + animation | Flickering | Isoler sur un layer séparé |
| `will-change` sur iOS | Parfois ignoré | Tester sans, ajouter si nécessaire |
| GPU layers límites | Crash sur vieux iPhone | Réduire le nombre de `will-change` |
| `vh` unité iOS | 100vh != viewport réel | Utiliser CSS `dvh` ou `window.innerHeight` |
| Overscroll bounce | ScrollTrigger calculs incorrects | `overflow: hidden` sur body ou `overscroll-behavior: none` |

```javascript
// Fix général iOS ScrollTrigger
ScrollTrigger.normalizeScroll(true);
// → normalise le comportement du scroll cross-browser
// → fix momentum scroll iOS qui "tire" les positions
```

---

### Memory Leaks — Détection et résolution

```javascript
// ─── Détecter les leaks ─────────────────────────────────
// DevTools → Memory → Heap snapshot → Comparer avant/après navigation
// Chercher des instances GSAP Tween qui persistent

// ─── Causes fréquentes ──────────────────────────────────
// 1. ScrollTriggers non killés au route change (SPA)
// 2. Event listeners (mousemove, resize) non retirés
// 3. gsap.context() sans revert() en React
// 4. Animations repeat: -1 sur des éléments détruits

// ─── Solution systématique ──────────────────────────────
// En SPA (React Router, Next.js) :
function cleanupOnRouteLeave() {
  ScrollTrigger.getAll().forEach(st => st.kill());
  ScrollTrigger.clearScrollMemory();
  gsap.globalTimeline.clear();
}

// En React — vérification StrictMode
// StrictMode monte/démonte 2× les composants en dev
// → si pas de cleanup → 2× les animations → détectable
// → implémenter gsap.context() + ctx.revert() correctement
```

---

### Animation Budget

```
Budget performance recommandé :
→ Max 8-10 animations simultanées sur mobile
→ Max 20-30 simultanées sur desktop
→ Max 3-5 ScrollTriggers avec scrub actif en même temps
→ Aucune animation top/left/width/height
→ FPS target : 60fps desktop, 30fps minimum mobile acceptable

Mesure :
→ DevTools Performance sur un device mobile réel (pas émulation)
→ Les iPhones anciens = le vrai test
→ Throttle CPU 4x dans DevTools pour simuler mobile
```

---

### Resize & Responsive

```javascript
// ScrollTrigger recalcule les positions au resize
// Mais pas automatiquement pour les heights dynamiques

// Debounce resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 200);
});

// Avec ResizeObserver (plus précis)
const ro = new ResizeObserver(() => ScrollTrigger.refresh());
ro.observe(document.body);

// tl.invalidate() → relit les valeurs initiales après resize
// Utile pour les animations dont la taille est calculée au démarrage
window.addEventListener('resize', () => {
  myTimeline.invalidate().restart();
});
```

---

<a id="partie-21-workflow"></a>
## PARTIE 21 — WORKFLOW PROFESSIONNEL

### `prefers-reduced-motion` — NON NÉGOCIABLE

```javascript
// Dans core.js — une fois pour toute l'app
const mm = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyMotionPreference() {
  if (mm.matches) {
    gsap.defaults({ duration: 0.01 });
    gsap.globalTimeline.timeScale(0);
  } else {
    gsap.defaults({ duration: 0.5 });
    gsap.globalTimeline.timeScale(1);
  }
}

applyMotionPreference();
mm.addEventListener('change', applyMotionPreference);
```

### Correspondances Figma → GSAP

| Figma | GSAP | Note |
|---|---|---|
| Ease Out | `power2.out` | Standard |
| Ease In | `power2.in` | |
| Ease In Out | `power2.inOut` | |
| Spring preset | `elastic.out(1, 0.5)` | Approximatif |
| Bouncy | `back.out(1.7)` | |
| 300ms | `duration: 0.3` | ÷ 1000 |
| Courbe custom | `CustomEase.create()` | Copier le SVG path de Figma |

### Collaboration Design/Dev

```
1. Design fournit :
   → Durées (tokens nommés : fast/normal/slow)
   → Easings (tokens nommés + courbe Bézier exportée)
   → Comportements (entrée depuis où, sortie vers où)
   → Timing des stagger (combien d'éléments, sur quelle durée)

2. Dev implémente dans config.js :
   → Durées et easings des tokens → constantes
   → Courbes Figma → CustomEase.create()

3. Revue d'animation :
   → Comparer l'animation codée avec le prototype Figma
   → gsap.globalTimeline.timeScale(0.3) pour comparer frame by frame
```

---

<a id="partie-22-projets"></a>
## PARTIE 22 — PROJETS RÉELS

### Loader avancé

```javascript
function initLoader() {
  const tl = gsap.timeline({
    onComplete: () => { document.querySelector('.loader').remove(); initPage(); },
  });
  tl
    .to('.loader-bar',    { scaleX: 1, duration: 1.4, ease: 'power2.inOut', transformOrigin: 'left' })
    .to('.loader-count',  { innerHTML: 100, duration: 1.4, snap: { innerHTML: 1 } }, 0)
    .to('.loader',        { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power3.inOut' }, '+=0.1')
    .from('.page-content',{ opacity: 0, duration: 0.4 }, '<0.4');
}
```

### Hero Section

```javascript
function createHeroTimeline(container) {
  const q  = gsap.utils.selector(container);
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl
    .from(q('.hero-eyebrow'),     { opacity: 0, y: 15, duration: 0.5 })
    .from(q('.hero-title'),       { opacity: 0, y: 60, duration: 1 },    '-=0.1')
    .from(q('.hero-description'), { opacity: 0, y: 30, duration: 0.7 },  '-=0.5')
    .from(q('.hero-cta > *'),     { opacity: 0, y: 20, stagger: 0.1 },   '-=0.4')
    .from(q('.hero-visual'),      { opacity: 0, scale: 0.96, duration: 1.2 }, 0.3);
  return tl;
}
```

### Navbar scroll-aware

```javascript
function initNavbar() {
  let last = 0;
  gsap.from('.navbar', { y: -80, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.5 });
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      const dir = self.scroll() > last ? 'down' : 'up';
      last = self.scroll();
      gsap.to('.navbar', {
        y:  dir === 'down' && last > 200 ? -80 : 0,
        backgroundColor: last > 50 ? 'rgba(0,0,0,0.9)' : 'transparent',
        backdropFilter:  last > 50 ? 'blur(12px)' : 'blur(0px)',
        duration: 0.4, ease: 'power2.out', overwrite: true,
      });
    },
  });
}
```

---

<a id="checklist"></a>
## PRODUCTION CHECKLIST ULTIME

### Performance

```
□ Uniquement transform + opacity animés (sauf justification documentée)
□ Aucun top/left/width/height en animation
□ markers: false en production (ScrollTrigger)
□ ScrollTrigger.refresh() après contenu dynamique / images chargées
□ ScrollTriggers killés au changement de route (SPA)
□ quickTo sur TOUS les mousemove/pointermove
□ Animations mobiles simplifiées (durées réduites, scrub désactivé)
□ will-change uniquement sur les animations continues (curseur, spinner)
□ gsap.ticker.lagSmoothing(500, 33) configuré
□ AnimationRegistry.killAll() sur route change
□ Testé avec CPU throttle 4x (DevTools)
□ FPS stable 60 desktop / 30+ mobile
```

### Accessibilité

```
□ prefers-reduced-motion implémenté dans core.js (global)
□ Attributs ARIA sur accordion/dropdown/modal animés
□ Animations non bloquantes pour la navigation clavier
□ clearProps: 'all' sur les animations one-shot
□ Testé avec Motion Reduced activé dans l'OS
□ Aucune animation qui déclenche des crises (flash, strobe) → WCAG 2.3.1
□ SplitText.revert() systématique → DOM accessible restauré
```

### React

```
□ useLayoutEffect (jamais useEffect pour les animations)
□ gsap.context() + ctx.revert() systématique sur TOUS les composants
□ Testé en StrictMode React (double mount/unmount)
□ useIsomorphicLayoutEffect en Next.js App Router
□ Aucun querySelector dans les composants React (useRef uniquement)
□ overwrite: true sur les animations déclenchées par des props
□ ScrollTriggers recréés correctement au remount
```

### Code & Architecture

```
□ config.js source de vérité (0 valeur en dur dans le code)
□ registerPlugin dans core.js une seule fois
□ Chaque fonction animation retourne un cleanup
□ .anim.js séparé pour les composants complexes
□ AnimationRegistry pour les grandes applications
□ Design tokens synchronisés avec config.js
□ Aucune animation de plus de 3 props sans justification
```

### Cross-browser & Device

```
□ Testé Chrome, Firefox, Safari
□ Testé iOS Safari (scroll, touch events)
□ ScrollTrigger.normalizeScroll(true) si iOS issues
□ transformBox: 'fill-box' sur les animations SVG
□ will-change limité sur iOS (crash mémoire)
□ Lenis ou ScrollSmoother désactivé sur iOS si performances insuffisantes
□ Resize handler avec debounce → ScrollTrigger.refresh()
□ tl.invalidate() après resize pour les animations calculées
```

### Production Deploy

```
□ GSDevTools non importé en production
□ markers: false dans tous les ScrollTrigger
□ console.log() d'animations supprimés
□ Bundle analyzé — imports GSAP tree-shaken
□ ScrollSmoother désactivé sur mobile
□ prefers-reduced-motion testé sur la build finale
□ Audit Lighthouse Accessibility > 90
□ Performance audit sur un iPhone 10 ou équivalent
```

---

<a id="erreurs"></a>
## ERREURS FRÉQUENTES — RÉFÉRENCE COMPLÈTE

| Erreur | Conséquence | Solution |
|---|---|---|
| Animer `top`/`left` | Reflow à chaque frame | Utiliser `x`/`y` (transform) |
| Oublier cleanup React | Memory leak, animations zombies | `ctx.revert()` dans le `return` |
| Oublier `gsap.registerPlugin()` | Silence total, aucune erreur visible | Dans `core.js`, une seule fois |
| `useEffect` au lieu de `useLayoutEffect` | Flash de contenu non-animé | Toujours `useLayoutEffect` |
| Trop de ScrollTriggers sur liste | Perfs dégradées | `ScrollTrigger.batch()` |
| `markers: true` en production | Debug lines visibles | Retirer systématiquement |
| Oublier `overwrite` sur hovers | Tremblements si interruption rapide | `overwrite: 'auto'` global |
| `will-change` sur tout | Crash mémoire GPU mobile | Uniquement anims continues |
| Delays manuels au lieu de Timeline | Code fragile | Timeline pour 3+ animations |
| Valeurs en dur (durées, easings) | Impossible à uniformiser | `config.js` source de vérité |
| `querySelector` dans React | Cible le mauvais composant | `useRef` systématiquement |
| Pas de `prefers-reduced-motion` | Inaccessible, WCAG fail | Dans `core.js` obligatoire |
| Oublier `ScrollTrigger.refresh()` | Positions incorrectes | Après tout changement layout |
| Animer mobile comme desktop | Freeze, batterie | Simplifier + désactiver scrub |
| SplitText sans `revert()` | DOM découpé, accessibilité brisée | `split.revert()` dans cleanup |
| `gsap.to()` dans mousemove | Centaines de tweens/seconde | `gsap.quickTo()` obligatoire |
| Timelines sans organisation | Code spaghetti | Pattern `.anim.js` + factories |
| ScrollTriggers non killés en SPA | Accumulation, bugs fantômes | `killAll()` au route change |
| Scroll hijacking sans sortie | Désorientation utilisateur | Toujours laisser une sortie keyboard |
| Animations trop longues (>800ms UI) | L'user attend | Respecter les durées UX |
| Easing linéaire sur tout | Semble robotique | `power2.out` minimum |
| Over-animation | Animation fatigue | Moins mais mieux |
| transformOrigin SVG sans transformBox | Rotation autour du mauvais point | `transformBox: 'fill-box'` |
| Lenis sans sync GSAP ticker | Scroll et animations désynchronisés | `gsap.ticker.add(t => lenis.raf(t * 1000))` |
| immediateRender par défaut | Flash en React avec `from()` | `immediateRender: true` si nécessaire |
| Timeline non `paused: true` | Joue immédiatement au load | `{ paused: true }` si contrôle manuel |

---

*GSAP Ultimate Reference 2026 — Motion Engineering Edition*
*Niveau : Senior Front-End / Motion Engineer*
*Usage : Référence personnelle long terme*
