# Resistance Scroll Quick Guide

## 🎯 What It Does

Creates an intentional, resistance-based scroll experience where:
- Scrolling is **slower than normal** (40% downward, 25% upward)
- Sections **scale and fade** during transitions
- Large **background text** moves with parallax effect
- Scroll **snaps decisively** to sections
- Motion is **slow and deliberate**

## 🚀 Quick Start

```tsx
import ResistanceScrollContainer from "@/components/resistance-scroll-container";
import ResistanceScrollSection from "@/components/resistance-scroll-section";

export default function Page() {
  return (
    <ResistanceScrollContainer>
      <ResistanceScrollSection 
        id="hero" 
        bgClass="light"
        backgroundText="UNIFIED"
      >
        <YourContent />
      </ResistanceScrollSection>
      
      <ResistanceScrollSection 
        id="features" 
        bgClass="dark"
        backgroundText="COMPLETE"
      >
        <MoreContent />
      </ResistanceScrollSection>
    </ResistanceScrollContainer>
  );
}
```

## 📋 Props Reference

### ResistanceScrollSection

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | string | undefined | Section identifier |
| `bgClass` | 'light' \| 'gray' \| 'dark' \| 'blue' \| 'none' | 'none' | Background gradient |
| `backgroundText` | string | undefined | Large decorative text |
| `className` | string | '' | Additional CSS classes |
| `children` | ReactNode | required | Section content |

## 🎨 Background Classes

```tsx
// Light gradient (white to light gray)
<ResistanceScrollSection bgClass="light">

// Gray gradient (light to medium gray)
<ResistanceScrollSection bgClass="gray">

// Dark gradient (dark gray tones)
<ResistanceScrollSection bgClass="dark">

// Blue gradient (light blue tones)
<ResistanceScrollSection bgClass="blue">

// No background
<ResistanceScrollSection bgClass="none">
```

## 💬 Background Text Examples

Good background text is:
- **Short**: 1-2 words max
- **Uppercase**: ALL CAPS
- **Meaningful**: Reinforces section message

```tsx
// ✅ Good examples
backgroundText="SYNC"
backgroundText="UNIFIED"
backgroundText="COMPLETE"
backgroundText="TRUSTED"
backgroundText="START"
backgroundText="REAL-TIME"

// ❌ Avoid
backgroundText="This is a long sentence"
backgroundText="lowercase text"
backgroundText="Too Many Words Here"
```

## ⚙️ Scroll Behavior

### Resistance Levels
- **Downward**: 40% speed (easier)
- **Upward**: 25% speed (harder, heavier feel)

### Transition Effects
- **Scale**: 0.96 → 1.0 (subtle zoom)
- **Opacity**: 0.3 → 1.0 (fade)
- **Duration**: 0.8 seconds
- **Easing**: cubic-bezier(0.2, 0.8, 0.2, 1)

### Background Text
- **Parallax**: Moves slower than content
- **Blur**: Up to 3px when exiting
- **Opacity**: 0.01 → 0.05 (very subtle)

## 🎭 Common Patterns

### Landing Page
```tsx
<ResistanceScrollContainer>
  <ResistanceScrollSection id="hero" bgClass="light" backgroundText="UNIFIED">
    <Hero />
  </ResistanceScrollSection>

  <ResistanceScrollSection id="features" bgClass="gray" backgroundText="COMPLETE">
    <Features />
  </ResistanceScrollSection>

  <ResistanceScrollSection id="testimonials" bgClass="light" backgroundText="TRUSTED">
    <Testimonials />
  </ResistanceScrollSection>

  <ResistanceScrollSection id="cta" bgClass="blue" backgroundText="START">
    <CallToAction />
  </ResistanceScrollSection>
</ResistanceScrollContainer>
```

### Product Page
```tsx
<ResistanceScrollContainer>
  <ResistanceScrollSection id="product" bgClass="dark" backgroundText="PREMIUM">
    <ProductHero />
  </ResistanceScrollSection>

  <ResistanceScrollSection id="specs" bgClass="light" backgroundText="POWERFUL">
    <Specifications />
  </ResistanceScrollSection>

  <ResistanceScrollSection id="buy" bgClass="blue" backgroundText="YOURS">
    <Purchase />
  </ResistanceScrollSection>
</ResistanceScrollContainer>
```

### Without Background Text
```tsx
<ResistanceScrollSection id="simple" bgClass="gray">
  <Content />
</ResistanceScrollSection>
```

## 🔧 Customization

### Adjust Scroll Resistance
Edit `components/resistance-scroll-container.tsx`:

```typescript
// Make scrolling faster
const DOWNWARD_RESISTANCE = 0.6; // Default: 0.4
const UPWARD_RESISTANCE = 0.4;   // Default: 0.25

// Make scrolling slower
const DOWNWARD_RESISTANCE = 0.3; // Default: 0.4
const UPWARD_RESISTANCE = 0.15;  // Default: 0.25
```

### Adjust Transition Speed
Edit `app/css/style.css`:

```css
.resistance-scroll-section {
  transition: 
    transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), /* Slower */
    opacity 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

### Adjust Scale Range
Edit `components/resistance-scroll-section.tsx`:

```typescript
// More dramatic scale
const minScale = 0.94; // Default: 0.96
const maxScale = 1.0;

// Less dramatic scale
const minScale = 0.98; // Default: 0.96
const maxScale = 1.0;
```

## ♿ Accessibility

### Automatic Features
✅ Respects `prefers-reduced-motion`  
✅ Keyboard navigation works  
✅ Screen reader friendly  
✅ No motion traps  
✅ Background text is `aria-hidden`

### Keyboard Controls
- **Arrow Up/Down**: Scroll with resistance
- **Page Up/Down**: Jump sections
- **Space**: Scroll down
- **Home/End**: First/last section

## 🐛 Troubleshooting

### Scroll feels broken
✓ Check browser console for errors  
✓ Verify container has `.resistance-scroll-container` class  
✓ Ensure sections have `.resistance-scroll-section` class

### Sections not snapping
✓ Check `scroll-snap-type: y mandatory` is applied  
✓ Verify `min-height: 100vh` on sections  
✓ Look for conflicting CSS

### Background text not visible
✓ Ensure `backgroundText` prop is provided  
✓ Check text color contrasts with background  
✓ Verify z-index (bg=1, content=2)

### Performance issues
✓ Reduce number of sections (4-6 ideal)  
✓ Simplify section content  
✓ Check DevTools Performance tab  
✓ Test on target devices

### Too slow/fast
✓ Adjust resistance values (see Customization)  
✓ Adjust smoothing factor  
✓ Test with real users

## 📱 Mobile Considerations

- Touch scrolling has same resistance as wheel
- Background text scales down on mobile
- Swipe gestures work naturally
- No conflicts with native gestures

## 🌐 Browser Support

✅ Chrome/Edge 88+  
✅ Firefox 85+  
✅ Safari 14+  
✅ iOS Safari 14+  
✅ Chrome Android 88+

## 💡 Tips

1. **Keep sections focused** - One idea per section
2. **Use contrasting backgrounds** - Helps distinguish sections
3. **Limit section count** - 4-6 sections ideal
4. **Test background text** - Ensure it doesn't distract
5. **Test on mobile** - Touch resistance may feel different
6. **Consider user expectations** - Custom scroll may surprise users

## 📚 Full Documentation

See `RESISTANCE_SCROLL_IMPLEMENTATION.md` for:
- Detailed technical documentation
- Architecture diagrams
- Performance optimization
- Advanced customization
- Complete API reference

## 🎓 Key Concepts

### Resistance
Scroll speed is intentionally slowed to create deliberate feel.

### Directional Resistance
Upward scroll is heavier than downward to reinforce progression.

### Section Transitions
Sections scale and fade during transitions for visual continuity.

### Background Typography
Large decorative text reinforces section message with parallax.

### Snap Behavior
Scroll always ends at a section, never midway.

---

**Quick Start**: Copy the code example above  
**Customize**: Edit resistance values and timing  
**Deploy**: Production-ready, no additional setup needed
