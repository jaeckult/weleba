# Pinned Scroll - Quick Start

## Installation

```bash
npm install gsap
# or
pnpm add gsap
# or
yarn add gsap
```

## Basic Usage

### 1. Import Component

```tsx
import PinnedScrollSection from '@/components/pinned-scroll-section';
```

### 2. Define Steps

```tsx
const steps = [
  {
    id: 'step-1',
    backgroundText: 'STEP 1',
    content: <YourContent1 />,
  },
  {
    id: 'step-2',
    backgroundText: 'STEP 2',
    content: <YourContent2 />,
  },
  {
    id: 'step-3',
    backgroundText: 'STEP 3',
    content: <YourContent3 />,
  },
];
```

### 3. Use Component

```tsx
<PinnedScrollSection
  id="my-pinned-section"
  steps={steps}
  bgClass="light"
/>
```

## Complete Example

```tsx
import PinnedScrollSection from '@/components/pinned-scroll-section';

export default function MyPage() {
  const steps = [
    {
      id: 'intro',
      backgroundText: 'WELCOME',
      content: (
        <div className="text-center">
          <h2 className="text-6xl font-bold mb-6">Welcome</h2>
          <p className="text-xl text-gray-600">Get started with our platform</p>
        </div>
      ),
    },
    {
      id: 'features',
      backgroundText: 'FEATURES',
      content: (
        <div className="grid grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Feature 1</h3>
            <p>Amazing feature description</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Feature 2</h3>
            <p>Another great feature</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Feature 3</h3>
            <p>One more awesome feature</p>
          </div>
        </div>
      ),
    },
    {
      id: 'cta',
      backgroundText: 'START',
      content: (
        <div className="text-center">
          <h2 className="text-6xl font-bold mb-6">Ready?</h2>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold">
            Get Started
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Normal section */}
      <section className="min-h-screen flex items-center justify-center">
        <h1>Regular Content</h1>
      </section>

      {/* Pinned section */}
      <PinnedScrollSection
        id="features-pinned"
        steps={steps}
        bgClass="light"
      />

      {/* Another normal section */}
      <section className="min-h-screen flex items-center justify-center">
        <h1>More Regular Content</h1>
      </section>
    </div>
  );
}
```

## Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | ✅ Yes | - | Unique section identifier |
| `steps` | `PinnedScrollStep[]` | ✅ Yes | - | Array of step objects |
| `bgClass` | `'light' \| 'gray' \| 'dark' \| 'blue' \| 'none'` | ❌ No | `'none'` | Background style |
| `className` | `string` | ❌ No | `''` | Additional CSS classes |

## Step Object

```typescript
interface PinnedScrollStep {
  id: string;              // Unique step ID
  content: ReactNode;      // Step content (JSX)
  backgroundText?: string; // Optional background text
}
```

## Background Classes

- `bgClass="light"` - White to light gray gradient
- `bgClass="gray"` - Light gray to gray gradient
- `bgClass="dark"` - Dark gray to darker gradient
- `bgClass="blue"` - Light blue gradient
- `bgClass="none"` - No background (transparent)

## How It Works

1. **Section Pins** - When section reaches top of viewport, it locks in place
2. **Steps Advance** - Scrolling reveals steps one by one
3. **Smooth Transitions** - Each step fades in/out with scale animation
4. **Section Unpins** - After last step, section releases and scroll continues

## Scroll Distance

- Each step consumes **100vh** (one viewport height) of scroll
- 3 steps = 300vh total scroll distance
- 4 steps = 400vh total scroll distance

## Tips

✅ **Use 3-5 steps** - Optimal for engagement  
✅ **Keep content concise** - One message per step  
✅ **Test on mobile** - Ensure touch scrolling works  
✅ **Mix with normal sections** - Don't pin everything  

❌ **Avoid >6 steps** - Causes scroll fatigue  
❌ **Don't nest pinned sections** - One level only  
❌ **Don't autoplay** - Let users control pace  

## Troubleshooting

### Steps not animating?
- Check GSAP is installed: `npm list gsap`
- Verify steps array has content
- Check browser console for errors

### Section not pinning?
- Ensure section has proper height
- Check no conflicting CSS
- Verify ScrollTrigger is registered

### Need help?
- See `PINNED_SCROLL_GUIDE.md` for detailed documentation
- Check `features-pinned-demo.tsx` for complete example

---

**Ready to use!** Just install GSAP and start creating pinned sections. 🚀
