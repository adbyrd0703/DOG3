'use client';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Ice Rink Background */}
        <div className="absolute inset-0 rink-lines opacity-30"></div>
        
        {/* Floating Pucks Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-16 h-16 bg-rink-50 rounded-full opacity-20 animate-[float_6s_ease-in-out_infinite]" 
               style={{ top: '20%', left: '10%', animationDelay: '0s' }}></div>
          <div className="absolute w-12 h-12 bg-rink-50 rounded-full opacity-15 animate-[float_8s_ease-in-out_infinite]" 
               style={{ top: '60%', right: '15%', animationDelay: '2s' }}></div>
          <div className="absolute w-20 h-20 bg-rink-50 rounded-full opacity-10 animate-[float_7s_ease-in-out_infinite]" 
               style={{ bottom: '20%', left: '20%', animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="mb-8 inline-block">
            <h1 className="font-display text-7xl md:text-9xl font-bold uppercase leading-none mb-8 animate-[slideDown_1s_ease-out]"
                style={{ 
                  background: 'linear-gradient(180deg, #ffffff 0%, #7dd3fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Dads on<br/>the Glass
            </h1>
          </div>
          
          <p className="text-3xl md:text-5xl font-display text-ice-400 mb-4 uppercase tracking-wide animate-[fadeIn_1.5s_ease-out]">
            First Shift. Last Whistle.
          </p>
          
          <p className="text-xl md:text-2xl font-body text-rink-600 mb-16 max-w-3xl mx-auto animate-[fadeIn_2s_ease-out]">
            Every Game. Every Moment.
          </p>

          <button className="glass-effect px-12 py-6 text-2xl font-display uppercase tracking-wider hover:bg-ice-500 hover:border-ice-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(14,165,233,0.6)] animate-[fadeIn_2.5s_ease-out]">
            Shop Now
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-ice-400 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-ice-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Brand Statement Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-12 text-ice-400">
            More Than Merch.<br/>It's a Movement.
          </h2>
          <p className="text-xl md:text-2xl text-rink-600 leading-relaxed mb-8">
            We're the dads at 5 AM with coffee in hand. The ones who know every referee's name. 
            The fathers driving thousands of miles, standing against the glass, living for every shift.
          </p>
          <p className="text-xl md:text-2xl text-ice-400 font-body leading-relaxed">
            Wear the badge. Rep the rink. Be the dad on the glass.
          </p>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-5xl md:text-6xl uppercase text-center mb-20 text-ice-400">
            Gear Up
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Classic Tees',
                price: '$32',
                description: 'Premium comfort for those long tournament days'
              },
              {
                title: 'Hoodies',
                price: '$58',
                description: 'Cold rink? Not anymore. Stay warm in style.'
              },
              {
                title: 'Dad Hats',
                price: '$28',
                description: 'The official uniform of the glass'
              },
              {
                title: 'Beanies',
                price: '$24',
                description: 'For when the arena hits 40 degrees'
              },
              {
                title: 'Drinkware',
                price: '$22',
                description: 'Coffee. Always. 5 AM game-ready.'
              },
              {
                title: 'Stickers',
                price: '$5',
                description: 'Rep it on your cooler, car, everywhere'
              }
            ].map((product, index) => (
              <div 
                key={index}
                className="glass-effect p-8 hover:bg-ice-500/10 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] cursor-pointer group"
              >
                <div className="aspect-square bg-gradient-to-br from-ice-500/20 to-rink-100/10 rounded-lg mb-6 flex items-center justify-center group-hover:from-ice-500/30 transition-all duration-300">
                  <div className="text-6xl text-ice-400">🏒</div>
                </div>
                <h3 className="font-display text-3xl uppercase mb-2 text-ice-400">
                  {product.title}
                </h3>
                <p className="text-2xl font-display text-rink-700 mb-4">
                  {product.price}
                </p>
                <p className="text-rink-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="glass-effect px-16 py-6 text-2xl font-display uppercase tracking-widest hover:bg-ice-500 hover:border-ice-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(14,165,233,0.6)]">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-rink-100/20 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="font-display text-4xl uppercase mb-4 text-ice-400">Dads on the Glass</h3>
              <p className="text-rink-600 text-lg mb-6">
                First Shift. Last Whistle. Every Game. Every Moment.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-rink-600 hover:text-ice-400 transition-colors text-2xl">📷</a>
                <a href="#" className="text-rink-600 hover:text-ice-400 transition-colors text-2xl">📘</a>
                <a href="#" className="text-rink-600 hover:text-ice-400 transition-colors text-2xl">🐦</a>
              </div>
            </div>
            <div className="flex flex-col md:items-end">
              <h4 className="font-display text-xl uppercase mb-4 text-rink-700">Stay Connected</h4>
              <p className="text-rink-600 mb-4">Join our newsletter for drops, deals & hockey dad wisdom</p>
              <div className="flex gap-2 w-full md:w-auto">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="glass-effect px-4 py-3 bg-transparent text-rink-700 placeholder-rink-500 flex-1 md:w-64"
                />
                <button className="glass-effect px-6 py-3 hover:bg-ice-500 hover:border-ice-400 transition-all font-display uppercase">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="text-center text-rink-500 text-sm border-t border-rink-100/20 pt-8">
            © 2024 Dads on the Glass. All rights reserved.
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-50px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
