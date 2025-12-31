export default function TestimonialsGrid() {
  const testimonials = [
    {
      quote: "This platform has completely transformed how we manage our boutique hotel. The real-time sync means we never worry about overbookings anymore.",
      author: "Maria Rodriguez",
      role: "Owner, Casa Bella Hotel",
      rating: 5
    },
    {
      quote: "The analytics dashboard gives us insights we never had before. We've increased our revenue by 40% in just six months.",
      author: "James Chen",
      role: "General Manager, Skyline Suites",
      rating: 5
    },
    {
      quote: "Customer support is outstanding. They helped us migrate from our old system in less than a week with zero downtime.",
      author: "Sophie Laurent",
      role: "Operations Director, Grand Hotel Paris",
      rating: 5
    },
    {
      quote: "Managing 5 properties used to be a nightmare. Now I can see everything from one dashboard. It's a game-changer.",
      author: "David Thompson",
      role: "Owner, Thompson Hotel Group",
      rating: 5
    },
    {
      quote: "The automated pricing feature alone has paid for the subscription many times over. Highly recommended!",
      author: "Anna Kowalski",
      role: "Revenue Manager, Baltic Resort",
      rating: 5
    },
    {
      quote: "Finally, a hotel management system that actually works the way we work. Intuitive, powerful, and reliable.",
      author: "Michael O'Brien",
      role: "Owner, Emerald Inn",
      rating: 5
    }
  ];

  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="text-center mb-16">
            <h2 className="construction-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="construction-text text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what hotel owners and managers have to say.
            </p>
          </div>

          <div className="construction-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="construction-card p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
