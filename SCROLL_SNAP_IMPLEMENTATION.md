# Section-Based Scroll Snapping Implementation

## Overview

This implementation provides a smooth, section-based scroll experience where each scroll action reveals a full, self-contained section. The page scrolls vertically in discrete steps, snapping cleanly to each section without stopping midway.

## Architecture

### 1. CSS-First Approach (`app/css/style.css`)

The implementation uses CSS scroll snapping as the primary mechanism:

```css
.scroll-snap-container {
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  overflow-y: scroll;
  height: 100vh;
}

.scroll-section {
  scroll-snap-align: start;
  scroll-snap-stop: always;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
```

**Key Features:**
- `scroll-snap-type: y mandatory` - Forces snapping on vertical scroll
- `scroll-snap-align: start` - Aligns sections to viewport top
- `scroll-snap-stop: always` - Prevents skipping sections
- `min-height: 100vh` - Each section fills the viewport
- `scroll-behavior: smooth` - Smooth transitions between sections

### 2. Components

#### ScrollContainer (`components/scroll-container.tsx`)
- Wraps the entire page content
- Applies scroll snap behavior to the container
- Client component for React hydration

#### ScrollSection (`components/scroll-section.tsx`)
- Wraps individual content sections
- Provides entrance animations using IntersectionObserver
- Supports different background styles
- Respects accessibility preferences

**Props:**
- `children`: Section content
- `className`: Additional CSS classes
- `bgClass`: Background gradient ('light', 'gray', 'dark', 'blue', 'none')
- `animate`: Enable/disable entrance animation (default: true)
- `id`: Section ID for navigation anchors

### 3. Animations

Subtle entrance animations trigger when sections become visible:

```css
.scroll-section-animate {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.scroll-section-animate.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

**Animation Behavior:**
- Fade in from 0 to 1 opacity
- Translate up by 20px
- 0.6s duration with ease-out timing
- Triggered by IntersectionObserver at 20% visibility threshold

### 4. Background Transitions

Each section can have a different background gradient for visual separation:

- **Light**: White to light gray gradient
- **Gray**: Light gray to medium gray gradient
- **Dark**: Dark gray gradient (for dark sections)
- **Blue**: Light blue gradient
- **None**: No background (inherits parent)

## Accessibility

### Reduced Motion Support

The implementation fully respects `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  .scroll-snap-container {
    scroll-behavior: auto;
  }
  
  .scroll-section-animate {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

**JavaScript Check:**
```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) return; // Skip animation setup
```

### Keyboard Navigation

- Standard keyboard scrolling (arrow keys, page up/down, space) works naturally
- Tab navigation through interactive elements is unaffected
- No motion traps or forced scroll behavior

### Screen Readers

- Semantic HTML structure maintained
- Section IDs enable skip links
- No ARIA overrides that could confuse assistive technology

## Browser Compatibility

**Scroll Snap Support:**
- Chrome/Edge: 69+
- Firefox: 68+
- Safari: 11+
- Mobile browsers: iOS Safari 11+, Chrome Android 69+

**IntersectionObserver:**
- All modern browsers (polyfill not needed for target browsers)

## Usage

### Adding a New Section

```tsx
<ScrollSection id="new-section" bgClass="light" animate={true}>
  <YourComponent />
</ScrollSection>
```

### Removing a Section

Simply remove the `<ScrollSection>` wrapper from the page component.

### Customizing Animation

To disable animation for a specific section:

```tsx
<ScrollSection id="no-animation" bgClass="gray" animate={false}>
  <Content />
</ScrollSection>
```

### Custom Background

Add a custom background class in `style.css`:

```css
.section-bg-custom {
  background: linear-gradient(to bottom, #yourcolor1 0%, #yourcolor2 100%);
}
```

Then use it:

```tsx
<ScrollSection className="section-bg-custom">
  <Content />
</ScrollSection>
```

## Performance Considerations

1. **CSS-First**: Scroll snapping is handled by the browser's native implementation
2. **Minimal JavaScript**: Only used for IntersectionObserver animations
3. **Passive Event Listeners**: No scroll event listeners that could block rendering
4. **GPU Acceleration**: Transform and opacity animations use GPU
5. **Lazy Loading**: IntersectionObserver only triggers when sections are visible

## Mobile Optimization

- Touch scrolling works naturally with snap points
- Momentum scrolling preserved
- No conflicts with pull-to-refresh
- Responsive breakpoints maintained in section content

## Debugging

### Section Not Snapping

Check:
1. Parent container has `scroll-snap-container` class
2. Section has `scroll-section` class
3. Section has `min-height: 100vh`
4. No conflicting CSS (overflow, height constraints)

### Animation Not Triggering

Check:
1. `animate={true}` prop is set
2. Browser supports IntersectionObserver
3. `prefers-reduced-motion` is not enabled
4. Section has `scroll-section-animate` class

### Scroll Feels Janky

- Ensure sections don't have excessive content causing layout shifts
- Check for heavy JavaScript running during scroll
- Verify GPU acceleration is working (check DevTools Performance tab)

## Future Enhancements

Potential improvements (not currently implemented):

1. **Section Progress Indicator**: Dots showing current section
2. **Keyboard Shortcuts**: Jump to specific sections with number keys
3. **Smooth Scroll Polyfill**: For older browsers
4. **Custom Easing**: More sophisticated animation curves
5. **Section Transitions**: Crossfade or slide transitions between sections

## Code Structure

```
app/
├── css/
│   └── style.css                 # Scroll snap CSS and animations
├── (default)/
│   └── page.tsx                  # Main page with ScrollContainer
components/
├── scroll-container.tsx          # Scroll snap wrapper
├── scroll-section.tsx            # Individual section wrapper
├── hero-home.tsx                 # Section content components
├── business-categories.tsx
├── features-planet.tsx
├── large-testimonial.tsx
└── cta.tsx
```

## Testing Checklist

- [ ] Scroll snaps to each section on desktop
- [ ] Scroll snaps to each section on mobile
- [ ] Animations trigger when sections become visible
- [ ] Reduced motion preference disables animations
- [ ] Keyboard navigation works (arrow keys, page up/down)
- [ ] Tab navigation through interactive elements works
- [ ] No layout shifts during scroll
- [ ] Performance is smooth (60fps)
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] Works on iOS Safari and Chrome Android

## Support

For issues or questions about this implementation, refer to:
- CSS Scroll Snap: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Scroll_Snap
- IntersectionObserver: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- Reduced Motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
