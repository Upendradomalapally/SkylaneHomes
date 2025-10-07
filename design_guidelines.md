# Skylane Homes - Luxury Real Estate Design Guidelines

## Design Approach: Reference-Based (Luxury Real Estate)

**Primary Inspiration:** Airbnb's premium property aesthetics + High-end real estate portfolio sites
**Justification:** Luxury real estate requires sophisticated visual storytelling, emotional engagement through imagery, and trust-building through premium design execution.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 25 15% 15% (Deep charcoal - sophistication)
- Secondary: 35 45% 55% (Warm bronze/gold - luxury accent)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 25 15% 15%
- Text Secondary: 25 10% 45%

**Dark Mode:**
- Primary: 35 45% 65% (Lighter bronze for contrast)
- Secondary: 35 40% 50% (Muted gold)
- Background: 25 15% 8% (Rich dark)
- Surface: 25 15% 12% (Elevated dark)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%

### B. Typography

**Font Stack:**
- Headings: 'Playfair Display' (Google Fonts) - Elegant serif for luxury feel
- Body: 'Inter' (Google Fonts) - Clean, modern sans-serif for readability
- Accent/Numbers: 'Libre Baskerville' for coordinate display (17°)

**Scale:**
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold
- Section Headers: text-4xl md:text-5xl font-semibold
- Subheadings: text-2xl md:text-3xl font-medium
- Body Large: text-lg leading-relaxed
- Body: text-base leading-relaxed
- Caption: text-sm

### C. Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 24, 32 (p-4, m-8, gap-12, py-16, etc.)

**Grid Structure:**
- Homepage Split: 60/40 layout (About Us left | Contact Form right) on desktop
- Mobile: Stack vertically (About Us → Contact Form)
- Max Container: max-w-7xl mx-auto
- Content Max Width: max-w-6xl for text-heavy sections

### D. Component Library

**Navigation:**
- Transparent overlay on hero, solid white on scroll
- Sticky positioning with backdrop blur
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with smooth slide-in

**Hero Section:**
- Full viewport height (h-screen) with parallax background image
- Large hero image showcasing luxury apartment exterior/interior
- Overlay gradient (from transparent to semi-dark) for text readability
- Centered headline with mission statement
- Dual CTA buttons (primary: "Explore Latitude 17°", secondary: "Contact Us")

**About Us Section (Homepage Left):**
- Card-based container with subtle shadow
- Mission/Vision split into visual blocks
- Icon accents for key points (quality, affordability, innovation)
- Team philosophy highlight with quote styling
- Subtle border-left accent in bronze

**Contact Form (Homepage Right):**
- Elevated card with stronger shadow for prominence
- Fields: Name, Email, Phone, Message (all required)
- Floating labels with smooth animation
- Bronze/gold accent on focus states
- Submit button with gradient (primary → secondary color)
- Success/error states with slide-in notifications

**Latitude 17° Showcase:**
- Full-width section with background image
- Coordinate display: Large stylized "17°" with Libre Baskerville
- Grid layout for amenities/features (3-column desktop, 1-column mobile)
- Image gallery with lightbox functionality
- Location map integration

**Features Section:**
- Icon + Title + Description cards
- 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- Hover lift effect (translate-y slight raise)
- Subtle background gradient on cards

**Footer:**
- Multi-column layout: Company Info | Quick Links | Contact | Social
- Newsletter signup with inline form
- Trust indicators (certifications, awards if applicable)
- Copyright and legal links

### E. Animations & Interactions

**Entrance Animations (Framer Motion):**
- Fade-in-up for text content (stagger children by 0.1s)
- Scale-in for cards and images (from 0.95 to 1)
- Slide-in-right for contact form
- Parallax scroll effect on hero background (slower than content)

**Scroll Triggers:**
- About Us section: Fade in when 30% visible
- Feature cards: Stagger animation on scroll
- Latitude 17° showcase: Parallax image movement
- Statistics counters: Animate from 0 on viewport entry

**Micro-interactions:**
- Button hover: Slight scale (1.02) + shadow increase
- Card hover: Lift effect (translateY -4px) + shadow enhance
- Form inputs: Label float animation, border color transition
- Navigation links: Underline slide-in effect

**Performance Optimizations:**
- Lazy load all images below fold
- Use transform/opacity for animations (GPU acceleration)
- Intersection Observer for scroll triggers
- Debounce scroll events

---

## Images Strategy

**Hero Section:** 
Large, high-quality image of luxury apartment exterior or stunning interior view with natural lighting. Image should convey premium quality and aspirational lifestyle. Use subtle overlay to ensure text readability.

**Latitude 17° Section:**
Gallery of 4-6 images showing: Building facade, living spaces, amenities, location views. Professional real estate photography with warm, inviting tones.

**About Us Visual:**
Optional background pattern or abstract geometric shapes in bronze/gold tones for visual interest without competing with content.

---

## Accessibility & Performance

- WCAG AA contrast ratios maintained
- Focus indicators on all interactive elements
- Semantic HTML structure
- Optimized images (WebP format with fallbacks)
- Code splitting for route-based loading
- Preload critical fonts and hero image
- Smooth scroll behavior with reduced motion preference support