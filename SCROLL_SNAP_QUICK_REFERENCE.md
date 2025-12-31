# Scroll Snap Quick Reference

## Basic Usage

### Wrap Your Page
```tsx
import ScrollContainer from "@/components/scroll-container";
import ScrollSection from "@/components/scroll-section";

export default function Page() {
  return (
    <ScrollContainer>
      <ScrollSection id="section1" bgClass="light">
        <YourContent />
      </ScrollSection>
      <ScrollSection id="section2" bgClass="dark">
        <MoreContent />
      </ScrollSection>
    </ScrollContainer>
  );
}
```

## ScrollSection Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Section content |
| `id` | string | undefined | Section ID for navigation |
| `bgClass` | 'light' \| 'gray' \| 'dark' \| 'blue' \| 'none' | 'none' | Background gradient |
| `animate` | boolean | true | Enable entrance animation |
| `className` | string | '' | Additional CSS classes |

## Background Classes

```tsx
// Light gradient (white to light gray)
<ScrollSection bgClass="light">

// Gray gradient (light to medium gray)
<ScrollSection bgClass="gray">

// Dark gradient (dark gray tones)
<ScrollSection bgClass="dark">

// Blue gradient (light blue tones)
<ScrollSection bgClass="blue">

// No background (transparent)
<ScrollSection bgClass="none">
```

## Common Patterns

### Hero Section (First Section)
```tsx
<ScrollSection id="hero" bgClass="light" animate={true}>
  <Hero />
</ScrollSection>
```

### Feature Section with Dark Background
```tsx
<ScrollSection id="features" bgClass="dark" animate={true}>
  <Features />
</ScrollSection>
```

### CTA Section (Last Section)
```tsx
<ScrollSection id="cta" bgClass="blue" animate={true}>
  <CallToAction />
</ScrollSection>
```

### Section Without Animation
```tsx
<ScrollSection id="static" bgClass="gray" animate={false}>
  <StaticContent />
</ScrollSection>
```

## CSS Classes Reference

### Container
- `.scroll-snap-container` - Main scroll container with snap behavior

### Sections
- `.scroll-section` - Full-viewport section with snap alignment
- `.scroll-section-animate` - Section with entrance animation
- `.is-visible` - Applied when section enters viewport

### Backgrounds
- `.section-bg-light` - White to light gray gradient
- `.section-bg-gray` - Light to medium gray gradient
- `.section-bg-dark` - Dark gray gradient
- `.section-bg-blue` - Light blue gradient

## Accessibility

### Reduced Motion
Automatically detected and respected:
```typescript
// No code needed - handled automatically
// Users with prefers-reduced-motion will see no animations
```

### Keyboard Navigation
All standard keyboard shortcuts work:
- Arrow keys: Scroll up/down
- Page Up/Down: Jump sections
- Space: Scroll down
- Home/End: First/last section

## Troubleshooting

### Section not snapping?
✓ Check parent has `scroll-snap-container` class  
✓ Check section has `scroll-section` class  
✓ Ensure section has `min-height: 100vh`

### Animation not working?
✓ Set `animate={true}` prop  
✓ Check browser supports IntersectionObserver  
✓ Verify reduced motion is not enabled

### Performance issues?
✓ Reduce content complexity in sections  
✓ Use lazy loading for images  
✓ Check DevTools Performance tab

## Browser Support

✅ Chrome/Edge 69+  
✅ Firefox 68+  
✅ Safari 11+  
✅ iOS Safari 11+  
✅ Chrome Android 69+

## Examples

### Landing Page Structure
```tsx
<ScrollContainer>
  {/* Hero */}
  <ScrollSection id="hero" bgClass="light">
    <Hero />
  </ScrollSection>

  {/* Features */}
  <ScrollSection id="features" bgClass="gray">
    <Features />
  </ScrollSection>

  {/* Testimonials */}
  <ScrollSection id="testimonials" bgClass="light">
    <Testimonials />
  </ScrollSection>

  {/* CTA */}
  <ScrollSection id="cta" bgClass="blue">
    <CTA />
  </ScrollSection>
</ScrollContainer>
```

### Product Page Structure
```tsx
<ScrollContainer>
  <ScrollSection id="product-hero" bgClass="dark">
    <ProductHero />
  </ScrollSection>

  <ScrollSection id="specs" bgClass="light">
    <Specifications />
  </ScrollSection>

  <ScrollSection id="gallery" bgClass="gray">
    <ImageGallery />
  </ScrollSection>

  <ScrollSection id="buy" bgClass="blue">
    <PurchaseSection />
  </ScrollSection>
</ScrollContainer>
```

## Tips

1. **Keep sections focused** - One main idea per section
2. **Use contrasting backgrounds** - Helps distinguish sections
3. **Limit section count** - 4-6 sections ideal for landing pages
4. **Test on mobile** - Ensure touch scrolling feels natural
5. **Content height** - Avoid sections that are too tall (>150vh)

## Need More Help?

See `SCROLL_SNAP_IMPLEMENTATION.md` for detailed documentation.
