---
name: "Bharat Business Design System"
description: "A trustworthy, high-contrast mobile-first design system for India's unified B2B and B2C marketplace connecting shopkeepers, manufacturers, wholesalers, service providers, and customers."
---

## Overview

**Bharat Business** embodies the spirit of modern Indian commerce—trustworthy, accessible, and built for scale across Tier 1, Tier 2, and Tier 3 cities. The visual language blends **Corporate / Modern** clarity with warm, energetic accents inspired by India's national palette.

- **Brand Personality:** Reliable, welcoming, action-oriented, and transparent.
- **Target Audience:** Indian shopkeepers (Kirana & retail), manufacturers, wholesalers, local service providers (electricians, CAs, logistics, repair), and everyday buyers across Hindi and English speakers.
- **Design Style:** Crisp light-mode surfaces (`#FAF9FC` and `#FFFFFF`) paired with deep **Navy Blue** (`#00142F` / `#0F294A`) for institutional trust and **Saffron Orange** (`#A04100` / `#FE7119`) for high-energy CTAs, free listing badges, and active states.

## Colors

The palette anchors on **Deep Navy Blue** as the primary trust color and **Saffron Orange** as the secondary action color, set against clean off-white and pure white surfaces for effortless readability in bright outdoor daylight. Semantic status tokens (`success`, `warning`) are reserved strictly for GST/MSME verification badges, live stock indicators, and payment/order states.

- **Primary (Navy Blue):** Used for headers, primary navigation, verified trust banners, and primary action buttons.
- **Secondary (Saffron Orange):** Used for "Free Listing" highlights, primary marketplace CTAs ("Call Now", "Get Quote", "Add Business"), and active tab indicators.
- **Surfaces:** Clean alabaster (`#FAF9FC`) background with crisp white (`#FFFFFF`) elevated cards and subtle neutral containers (`#F5F3F6`, `#EFEDF1`).

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#00142F"
    on-primary: "#FFFFFF"
    primary-container: "#0F294A"
    on-primary-container: "#D5E3FF"
    secondary: "#A04100"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE7119"
    on-secondary-container: "#351000"
    tertiary: "#230F00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#402100"
    on-tertiary-container: "#FFDCC0"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9FC"
    on-background: "#1B1B1E"
    surface: "#FAF9FC"
    surface-dim: "#DBD9DD"
    surface-bright: "#FAF9FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F6"
    surface-container: "#EFEDF1"
    surface-container-high: "#E9E7EB"
    surface-container-highest: "#E3E2E5"
    on-surface: "#1B1B1E"
    surface-variant: "#E0E2EB"
    on-surface-variant: "#44474E"
    outline: "#74777F"
    outline-variant: "#C4C6CF"
    inverse-surface: "#2F3033"
    inverse-on-surface: "#F2F0F3"
    inverse-primary: "#B0C8F1"
  dark:
    primary: "#B0C8F1"
    on-primary: "#183152"
    primary-container: "#0F294A"
    on-primary-container: "#D5E3FF"
    secondary: "#FFB693"
    on-secondary: "#561F00"
    secondary-container: "#F0670A"
    on-secondary-container: "#2A2A2A"
    tertiary: "#F2BC8B"
    on-tertiary: "#492904"
    tertiary-container: "#402100"
    on-tertiary-container: "#FFDCC0"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E5"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#38393C"
    surface-container-lowest: "#0D0E11"
    surface-container-low: "#1B1B1E"
    surface-container: "#1F2022"
    surface-container-high: "#292A2D"
    surface-container-highest: "#343537"
    on-surface: "#E3E2E5"
    surface-variant: "#44474E"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9199"
    outline-variant: "#44474E"
    inverse-surface: "#E3E2E5"
    inverse-on-surface: "#2F3033"
    inverse-primary: "#485F83"
```

## Typography

**Instrument Sans** leads all headlines, screen titles, and prominent prices with crisp neo-grotesque authority. **Mulish** powers body copy, product descriptions, bilingual labels, and form inputs with generous x-height for effortless mobile scanning. **Spline Sans Mono** handles GSTIN numbers, phone numbers, SKUs, and tabular financial figures.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Mulish"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Mulish"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Mulish"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Mulish"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Mulish"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first Android layout targeting `390px` viewport width with `16px` horizontal page margins and a strict `4px` / `8px` spacing rhythm. Cards use `12px`–`16px` internal padding and `12px` grid gaps. Persistent bottom navigation (`Home`, `Explore`, `Add Business`, `Messages`, `Profile`) sits fixed at `68px` height with `80px` bottom clearance on scrollable `<main>` containers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Tonal layering combined with crisp `1px` `outline-variant` hairline borders on `surface-container-lowest` (`#FFFFFF`) cards against the `surface` (`#FAF9FC`) canvas. Subtle ambient shadows (`0 2px 8px rgba(0, 20, 47, 0.06)`) are reserved for the sticky top app bar, floating bottom navigation bar, and primary floating CTAs.

## Shapes

Friendly, structured Android Material 3-inspired geometry: `12px` (`md`) for product/service cards and input fields, `16px` (`lg`) for featured banners and dashboard metric cards, `8px` (`DEFAULT`) for badges and thumbnails, and `9999px` (`full`) for filter chips, avatars, and primary pill buttons.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Snappy, tactile Android feedback. Tap and state transitions complete in `100ms` (`state-change`), while screen and sheet transitions decelerate over `220ms` (`surface-enter`). No decorative looping animations.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Direct, respectful, entrepreneurial, and bilingual-friendly (English with natural Hindi/Hinglish touchpoints where appropriate, e.g., "Free Business Listing • मुफ़्त व्यापार पंजीकरण").
- **Capitalisation:** Sentence case for body copy and descriptions; Title Case for screen headers, category names, and primary action buttons.
- **Currency & Numbers:** Always format Indian Rupees with `₹` and Indian numbering commas (e.g., `₹1,25,000`, `₹450 / piece`, `MOQ: 50 Units`) using `tabular-nums`.
- **Action Labels:** Specific verb-led labels (`List Business Free`, `Get Best Quote`, `Call Supplier`, `Book Service`)—never generic `Submit` or `OK`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
