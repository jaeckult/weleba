import Image from "next/image";
import PageIllustration from "@/components/page-illustration";
import SkylineBackground from "@/components/skyline-background";
import Avatar01 from "@/public/images/avatar-01.jpg";
import Avatar02 from "@/public/images/avatar-02.jpg";
import Avatar03 from "@/public/images/avatar-03.jpg";
import Avatar04 from "@/public/images/avatar-04.jpg";
import Avatar05 from "@/public/images/avatar-05.jpg";
import Avatar06 from "@/public/images/avatar-06.jpg";

export default function HeroHome() {
  return (
    <section className="relative overflow-hidden">
      <PageIllustration />
      <SkylineBackground />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">
          {/* Trust indicators - Avatars + subtle text */}
          <div className="construction-item text-center mb-10">
            <div className="inline-flex items-center gap-4">
              <div className="flex -space-x-3">
                {[Avatar01, Avatar02, Avatar03, Avatar04, Avatar05, Avatar06].map((avatar, i) => (
                  <Image
                    key={i}
                    className="construction-image rounded-full border-4 border-white shadow-md"
                    src={avatar}
                    width={40}
                    height={40}
                    alt={`Hotel owner ${i + 1}`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Trusted by <span className="font-semibold text-gray-900">500+ hotels</span> worldwide
              </p>
            </div>
          </div>

          {/* Main headline */}
          <div className="text-center">
            <h1 className="construction-heading text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              All-in-One Hotel Management{' '}
              <span className="block text-blue-600">Made Simple</span>
            </h1>

            <p className="construction-text text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-12">
              Manage rooms, rates, and availability across Booking.com, Airbnb, Expedia, and your own website — 
              all from one powerful dashboard. No more overbookings, no more manual updates.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <a
                href="#demo"
                className="construction-button px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-0.5"
              >
                Request a Free Demo
              </a>
              <a
                href="#features"
                className="construction-button px-8 py-4 bg-white text-gray-800 text-lg font-semibold rounded-xl shadow-md border border-gray-200 hover:bg-gray-50 transition"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Dashboard Preview Mockup */}
          <div className="relative mx-auto max-w-5xl">
            <div
              className="construction-card relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-white"
              data-aos="fade-up"
            >
              {/* Browser bar */}
              <div className="flex items-center gap-3 px-6 py-4 bg-gray-100 border-b border-gray-200">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 text-center">
                  <span className="text-sm font-medium text-gray-700">weleba.com</span>
                </div>
              </div>

              {/* Dashboard Preview */}
              <div className="relative">
                <Image
                  src="/images/image.png"
                  alt="Hotel management dashboard preview"
                  width={1024}
                  height={682}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>

            {/* Floating subtle badge */}
            {/* <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-lg border border-gray-200 text-sm font-medium text-gray-700">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Real-time sync active
              </span>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}