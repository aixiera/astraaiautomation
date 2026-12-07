# React Bits integration

Twenty genuine JS/CSS components downloaded from the official [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) repository, pinned at commit `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`. Retrieved 2026-12-06. All JSX and CSS are the upstream versions at that commit. Component filenames and SHA-256 hashes are recorded in `src/components/reactbits/provenance.json`.

The upstream **MIT + Commons Clause License Condition v1.0** is preserved at `src/components/reactbits/LICENSE.md`. It permits these components as part of a commercial website; it restricts selling or redistributing the components themselves as a library, bundle, port, or component product. Do not describe this dependency as plain MIT.

## Dependencies

Required external packages in addition to React and React DOM:

`gsap`, `@gsap/react`, `motion`, `@hugeicons/react`, `@hugeicons/core-free-icons`.

Aurora and Silk use native WebGL2 in this upstream revision. They do not require `three`, `@react-three/fiber`, or `ogl`.

Each JSX imports its own CSS. Default imports use `src/components/reactbits/Name/Name.jsx`; `index.js` also exports every component by name. Prefer direct imports for lazy-loaded sections.

## APIs and restrained settings

| Component | Important current props | Suggested use |
|---|---|---|
| PillNav | `items={[{label,href}]}`, `logo` (React node or image URL), `logoHref`, `activeHref`, `onItemClick`, `theme="light"`, `surface="solid"`, `intro={false}`, `collapse="auto"`, `highlightColor`, `highlightTextColor`, `barColor`, `textColor` | Desktop header; no more than five navigation targets. |
| CardNav | `items={[{label,description,links:[{label,href}]}]}`, `logo`, `cta={{label,href}}`, `theme="light"`, `intro={false}`, `maxWidth`, `open`, `onOpenChange`, `onLinkClick` | Mobile alternative to PillNav, pointing to the same destinations. |
| SplitText | `text`, `tag="h1"`, `splitType="words"`, `textAlign="left"`, `duration={0.6}`, `delay={55}`, `trigger="view"`, `loop={false}` | One headline entrance. `text` is a prop, not children. |
| RotatingText | `texts`, `rotationInterval={4500}`, `splitBy="words"`, `auto`, `loop`, `pauseOnHover`, `effect="slide"`, `mainClassName` | A short supporting phrase; use `auto={false}` if reduced motion is active. |
| GradientText | `children`, `colors`, `animationSpeed={14}`, `variant="linear"`, `glow={0}`, `className` | A short emphasized phrase, with dark sage colors for readable contrast. |
| AnimatedContent | `children`, `distance={16}`, `duration={0.55}`, `once`, `threshold={0.1}`, `className`, `style` | Small section entrance, no long delays. |
| FadeContent | `children`, `duration={0.5}`, `blur={false}`, `once`, `className`, `style` | Content entrance without visual distortion. Duration is in seconds in this revision. |
| LogoLoop | `logos={[{node:<span>…</span>,title:'…'}]}`, `speed={30}`, `logoHeight={24}`, `gap={40}`, `pauseOnHover`, `ariaLabel`, `intro={false}` | Text/icons for clinic specialties. Do not imply unverified client relationships. |
| CountUp | `to`, `from={0}`, `duration={1}`, `prefix`, `suffix`, `decimals`, `trigger="view"` | A factual fixed number (for example process steps), not invented customer outcomes. |
| MagicBento | `items={[{id,title,description,icon,visual,content,colSpan,rowSpan,href}]}`, `columns`, `rowHeight`, `theme="light"`, `textAutoHide={false}`, `enableStars={false}`, `enableTilt={false}`, `enableMagnetism={false}`, `clickEffect={false}`, `glowColor`, `intro={false}` | Custom service cards. Keep the descriptions visible. Use custom `visual` JSX or `content` rather than built-in sample dashboards. |
| SpotlightCard | `children`, `theme="light"`, `intensity={0.08}`, `borderGlow={0.15}`, `ambient={false}`, `flare={false}`, `className`, `style` | Trust/practice cards with subtle hover detail. |
| TiltedCard | `children` or `imageSrc`, `altText`, `containerHeight`, `containerWidth`, `imageHeight`, `imageWidth`, `rotateAmplitude={3}`, `scaleOnHover={1.01}`, `showTooltip={false}`, `gyroscope={false}`, `intro={false}`, `className` | Clinic illustration or workflow preview; no required hover-only information. |
| Carousel | `items={[{id,title,description,icon,image,alt}]}` or array of React elements, `baseWidth`, `aspectRatio`, `theme="light"`, `effect="slide"`, `autoplay={false}`, `arrows`, `indicator="dots"`, `onChange`, `className` | Manually browsable scenarios, explicitly marked as examples. |
| ScrollStack | `children`, `useWindowScroll`, `smoothScroll={false}`, `itemDistance`, `itemStackDistance`, `stackPosition`, `itemScale`, `baseScale`, `dimAmount`, `holdDistance`, `className` | Short process story. Named export `ScrollStackItem` wraps each child. Keep mobile static with CSS if needed. |
| Stepper | `children`, `step`, `initialStep={1}`, `onStepChange`, `onFinalStepCompleted`, `linear`, `disableStepIndicators`, `nextButtonProps`, `completeButtonText`, `completedContent`, `theme="light"`, `accentColor`, `width` | Consultation preview. Named export `Step` accepts `title` as child metadata; validation remains app responsibility. |
| ElasticSlider | `value`, `onChange(number)`, `startingValue`, `maxValue`, `isStepped`, `stepSize`, `leftIcon`, `rightIcon`, `valuePosition`, `formatValue`, `ariaLabel`, `rangeColor`, `maxStretch={8}`, `bounce={0.1}` | Calculator input. Pass custom icons or null to avoid its default volume icons. |
| Counter | `value`, `fontSize`, `prefix`, `suffix`, `decimals`, `locale="en-CA"`, `duration={0.4}`, `motionBlur={false}`, `intro={false}`, `style` | Calculator output. This version uses locale formatting, not old `places` props. |
| GlassSurface | `children`, `width`, `height`, `borderRadius`, `backgroundOpacity`, `refraction={false}`, `blur`, `className`, `style` | Small readable floating status panel. `refraction={false}` avoids expensive backdrop mirroring. |
| Aurora | `colorStops`, `speed={0.25}`, `opacity={0.2}`, `lightMode`, `mouseInteraction={false}`, `intro={false}`, `dpr={1}`, `paused`, `style` | One soft decorative hero layer, in a sized parent. |
| Silk | `color`, `sheenColor`, `speed={0.4}`, `lightMode`, `mouseInteraction={false}`, `clickRipple={false}`, `intro={false}`, `dpr={1}`, `paused`, `style` | Small closing CTA background, in a sized parent. |

## Required custom data

PillNav, CardNav, MagicBento, and Carousel contain upstream sample content. Always pass real custom `items`. MagicBento includes animated sample dashboard artwork and generic security claims; avoid its `DEFAULT_ITEMS` and built-in `visual` strings. Use your own short clinic workflow artwork. CardNav has sample Careers/X links; replace every link. Carousel defaults explain the component; replace all slides. LogoLoop needs explicit logos and must not imply clients or integrations that have not been verified.

## Integration notes

- A five-destination header can use PillNav on desktop and CardNav on mobile; these are alternative navigation renderings rather than ten destinations.
- Put legal information in dialogs or footer links without expanding the primary navigation.
- Upstream CSS uses component-specific class prefixes. No unscoped `html`, `body`, `button`, `a`, heading, paragraph, or universal top-level selectors were found in the imported CSS.
- Reduced-motion checks exist across the upstream components. The application should additionally stop automatic phrase rotation and offer static fallbacks for decorative shader layers.
- Set manual carousels, low movement, and readable visible text. Keep disclosure text and form errors outside animated overlays.
- Do not confuse frontend Stepper completion with a delivered lead. It needs a connected backend or an explicit local-only draft result.
- Calculator estimates must show their inputs/formula and should not be presented as measured clinic outcomes.
- Parent application build and browser testing remain required; source acquisition alone does not establish runtime correctness.
