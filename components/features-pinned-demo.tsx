import PinnedScrollSection from './pinned-scroll-section';

/**
 * FeaturesPinnedDemo
 * 
 * Example of a pinned scroll section with multiple steps.
 * This section will lock in place and reveal features one by one as you scroll.
 */
export default function FeaturesPinnedDemo() {
  const steps = [
    {
      id: 'step-1',
      backgroundText: 'UNIFIED',
      content: (
        <div className="text-center">
          <h2 className="construction-heading mb-6 text-5xl font-bold md:text-6xl">
            One Platform
          </h2>
          <p className="construction-text mx-auto max-w-2xl text-xl text-gray-600">
            Everything you need to manage your hospitality business in one unified platform.
          </p>
        </div>
      ),
    },
    {
      id: 'step-2',
      backgroundText: 'SYNC',
      content: (
        <div className="text-center">
          <h2 className="construction-heading mb-6 text-5xl font-bold md:text-6xl">
            Real-Time Sync
          </h2>
          <p className="construction-text mx-auto max-w-2xl text-xl text-gray-600">
            Automatic synchronization across all channels. No double bookings, ever.
          </p>
          <div className="construction-grid mt-8 grid grid-cols-3 gap-4">
            <div className="construction-card rounded-lg bg-white p-6 shadow-lg">
              <div className="construction-icon mb-2 text-3xl">🏠</div>
              <div className="font-semibold">Airbnb</div>
            </div>
            <div className="construction-card rounded-lg bg-white p-6 shadow-lg">
              <div className="construction-icon mb-2 text-3xl">🔵</div>
              <div className="font-semibold">Booking.com</div>
            </div>
            <div className="construction-card rounded-lg bg-white p-6 shadow-lg">
              <div className="construction-icon mb-2 text-3xl">✈️</div>
              <div className="font-semibold">Expedia</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'step-3',
      backgroundText: 'AUTOMATE',
      content: (
        <div className="text-center">
          <h2 className="construction-heading mb-6 text-5xl font-bold md:text-6xl">
            Full Automation
          </h2>
          <p className="construction-text mx-auto max-w-2xl text-xl text-gray-600">
            Automated pricing, messaging, and operations. Focus on growth, not busywork.
          </p>
          <div className="mt-8 flex justify-center gap-8">
            <div className="construction-card text-center rounded-lg bg-white p-8 shadow-lg">
              <div className="mb-2 text-6xl font-bold text-blue-600">95%</div>
              <div className="text-gray-600">Time Saved</div>
            </div>
            <div className="construction-card text-center rounded-lg bg-white p-8 shadow-lg">
              <div className="mb-2 text-6xl font-bold text-blue-600">3x</div>
              <div className="text-gray-600">Revenue Growth</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'step-4',
      backgroundText: 'SCALE',
      content: (
        <div className="text-center">
          <h2 className="construction-heading mb-6 text-5xl font-bold md:text-6xl">
            Scale Effortlessly
          </h2>
          <p className="construction-text mx-auto max-w-2xl text-xl text-gray-600">
            From 1 property to 1000+. Our platform grows with your business.
          </p>
          <div className="mt-8">
            <button className="construction-button rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-blue-700">
              Start Free Trial
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <PinnedScrollSection
      id="features-pinned"
      steps={steps}
      bgClass="light"
    />
  );
}
