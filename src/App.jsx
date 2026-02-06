import { useState, useEffect } from 'react';
import { MessageCircle, Heart, Sparkles, Gift, Wine, MapPin, Clock, CheckCircle, Star, ChevronRight } from 'lucide-react';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [chatMessages, setChatMessages] = useState([
    { type: 'user', text: 'Hi! I want to plan something special for Valentine\'s 🌹', time: '10:23 AM' },
  ]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    // Animate chat messages
    const timers = [
      setTimeout(() => {
        setChatMessages(prev => [...prev, 
          { type: 'bot', text: 'That\'s wonderful! Tell me a bit about your plans. What\'s your budget and what kind of vibe are you going for?', time: '10:23 AM' }
        ]);
      }, 1500),
      setTimeout(() => {
        setChatMessages(prev => [...prev,
          { type: 'user', text: 'Around 15k, something romantic but fun. Maybe a nice dinner?', time: '10:24 AM' }
        ]);
      }, 3000),
      setTimeout(() => {
        setChatMessages(prev => [...prev,
          { type: 'bot', text: 'Perfect! Here are 3 amazing options for you:\n\n🍽️ Talisman Restaurant - Rooftop dining\n🍽️ The Forge - Cozy & intimate\n🍽️ Medina Palms - Beachside luxury\n\nWhich vibe speaks to you?', time: '10:24 AM' }
        ]);
      }, 4500),
    ];

    return () => {
      window.removeEventListener('scroll', handleScroll);
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-rose-50 to-pink-50 relative overflow-hidden">
      {/* Animated rose petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-fall"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF1654">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        ))}
      </div>

      {/* Hero Section - Kept as is */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-7xl w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="space-y-8 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="animate-bounce-slow">
                  <Heart className="w-16 h-16 text-rose-600 drop-shadow-2xl fill-rose-600" />
                </div>
                <span className="text-rose-600 text-lg font-semibold">Valentine's 2026</span>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
                <span 
                  className="block text-gray-900 drop-shadow-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Valentine's Made
                </span>
                <span 
                  className="block text-rose-600 drop-shadow-lg mt-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Effortless
                </span>
              </h1>

              <p 
                className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                From romantic dinners to roses at your door—everything handled through one simple WhatsApp conversation. 🌹
              </p>

              <div className="pt-4 animate-slideUp" style={{ animationDelay: '0.3s' }}>
                <a
                  href="https://wa.me/254742603407?text=Hi%2C%20I%27d%20like%20to%20plan%20something%20special%20for%20Valentine%27s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-600 to-pink-500 text-white px-8 py-5 rounded-2xl text-lg font-semibold hover:shadow-2xl hover:shadow-rose-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  <MessageCircle className="w-6 h-6" />
                  Start Planning on WhatsApp
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="flex flex-wrap gap-6 pt-4 items-center">
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                    <span className="text-lg">🇰🇪</span>
                  </div>
                  <span className="text-sm font-medium">Made for Nairobi</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                    <span className="text-lg">⚡</span>
                  </div>
                  <span className="text-sm font-medium">Book in 5 Minutes</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                    <span className="text-lg">💯</span>
                  </div>
                  <span className="text-sm font-medium">Handpicked Venues</span>
                </div>
              </div>
            </div>

            {/* Right side - WhatsApp Chat Mockup */}
            <div className="animate-slideUp lg:block hidden" style={{ animationDelay: '0.5s' }}>
              <div className="relative">
                <div className="bg-white rounded-4xl p-4 shadow-2xl max-w-sm mx-auto border-8 border-white/50 shadow-rose-500/20">
                  <div className="bg-gray-800 h-6 w-16 rounded-full mx-auto mb-2"></div>
                  
                  <div className="bg-gradient-to-r from-rose-600 to-pink-500 text-white px-4 py-3 rounded-t-3xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">Valentine's by Peskaya</h3>
                      <p className="text-xs text-white/80">Typing...</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-b from-rose-50 to-white p-4 space-y-3 h-96 overflow-y-auto rounded-b-3xl">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-messageSlide`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                            msg.type === 'user'
                              ? 'bg-gradient-to-r from-rose-500 to-pink-400 text-white rounded-br-none'
                              : 'bg-white border border-rose-100 rounded-bl-none'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-line">{msg.text}</p>
                          <p className={`text-[10px] mt-1 ${msg.type === 'user' ? 'text-rose-100' : 'text-gray-500'} text-right`}>{msg.time}</p>
                        </div>
                      </div>
                    ))}
                    
                    {chatMessages.length >= 4 && (
                      <div className="flex justify-start animate-messageSlide" style={{ animationDelay: '0.5s' }}>
                        <div className="bg-white max-w-[80%] rounded-2xl rounded-bl-none px-4 py-3 shadow-sm border border-rose-100">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                            <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 text-6xl animate-float">🌹</div>
                <div className="absolute -bottom-6 -left-6 text-5xl animate-float" style={{ animationDelay: '1s' }}>💐</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Redesigned */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">SIMPLE PROCESS</span>
            </div>
            <h2 
              className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Plan Your Perfect Date
              <br />
              <span className="text-rose-600">in 3 Easy Steps</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">No stress, no hassle—just tell us what you want and we'll make it happen</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageCircle className="w-12 h-12" />,
                title: "Chat with AI",
                description: "Describe your dream Valentine's experience—budget, vibe, preferences. Our AI understands exactly what you need.",
                color: "from-rose-500 to-pink-400"
              },
              {
                icon: <Gift className="w-12 h-12" />,
                title: "Get Curated Options",
                description: "Receive 3 perfectly matched packages from our handpicked Nairobi venues. Choose your favorite with one tap.",
                color: "from-purple-500 to-indigo-400"
              },
              {
                icon: <Wine className="w-12 h-12" />,
                title: "Enjoy & Celebrate",
                description: "We handle all bookings, payments, and confirmations. You just show up and create beautiful memories.",
                color: "from-orange-500 to-amber-400"
              }
            ].map((step, idx) => (
              <div
                key={idx}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl blur-xl`}></div>
                <div className="relative bg-white p-8 rounded-3xl border-2 border-gray-100 group-hover:border-rose-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                  <div className="mb-6">
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${step.color} text-white mb-4`}>
                      {step.icon}
                    </div>
                    <div className="text-rose-100 text-8xl font-bold absolute top-0 right-6 opacity-10">
                      {idx + 1}
                    </div>
                  </div>
                  <h3 
                    className="text-2xl font-bold text-gray-900 mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>Step {idx + 1} of 3</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Nairobi Venues - New Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2 rounded-full mb-4">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">NAIROBI'S FINEST</span>
            </div>
            <h2 
              className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Handpicked Nairobi
              <br />
              <span className="text-rose-600">Venues & Partners</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">We've curated the most romantic spots across the city just for you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                category: "Fine Dining",
                venues: ["Tamarind Nairobi", "Talisman Restaurant", "Jiko - The Tribe Hotel", "And Many more"],
                color: "rose"
              },
              {
                category: "Luxury Hotels",
                venues: ["Sankara Nairobi", "Villa Rosa Kempinski", "Fairmont The Norfolk", "And Many more"],
                color: "purple"
              },
              {
                category: "Unique Experiences",
                venues: ["Karura Forest Picnic", "Nairobi National Park", "Giraffe Manor", "And Many more"],
                color: "amber"
              }
            ].map((category, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-rose-100 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
                <ul className="space-y-3">
                  {category.venues.map((venue, vIdx) => (
                    <li key={vIdx} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        category.color === 'rose' ? 'bg-rose-500' :
                        category.color === 'purple' ? 'bg-purple-500' :
                        'bg-amber-500'
                      }`}></div>
                      <span className="text-gray-700">{venue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Redesigned */}
      <section className="relative py-24 px-6 bg-linear-to-br from-gray-900 to-rose-900 overflow-hidden">
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <Heart className="w-20 h-20 mx-auto text-rose-400 animate-pulse-slow" fill="#f472b6" />
          </div>
          
          <h2 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Create
            <br />
            <span className="text-rose-300">Unforgettable Memories?</span>
          </h2>
          
          <p className="text-xl text-rose-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Don't leave your Valentine's plans to chance. Let our AI concierge craft the perfect experience tailored just for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://wa.me/254YOUR_NUMBER?text=Hi%2C%20I%27d%20like%20to%20plan%20something%20special%20for%20Valentine%27s"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 bg-linear-to-r from-rose-500 to-pink-500 text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:shadow-2xl hover:shadow-rose-500/40 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              Start Planning on WhatsApp
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="tel:+254700000000"
              className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-white/20 transition-all duration-300"
            >
              <span className="text-xl">📞</span>
              Call Us: +254 742603407
            </a>
          </div>
          
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            {[
              { value: "24/7", label: "AI Support" },
              { value: "5 min", label: "Average Booking" },
              { value: "100%", label: "Happy Couples" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-rose-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Redesigned */}
      <footer className="relative py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
                <span className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Valentine's by Peskaya
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your AI-powered personal assistant for unforgettable Valentine's experiences in Nairobi.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-rose-400 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Packages</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Partner Venues</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">FAQs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Contact Us</h4>
              <div className="space-y-3 text-gray-400">
                <a 
                  href="https://wa.me/254742603407" 
                  className="flex items-center gap-2 hover:text-rose-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Chat
                </a>
                <p className="flex items-center gap-2">
                  <span className="text-xl">📍</span>
                  Nairobi, Kenya
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Partners</h4>
              <div className="grid grid-cols-2 gap-2">
                {["Tamarind", "Sankara", "Karura", "Villa Rosa", "Talisman", "Fairmont"].map((name) => (
                  <span key={name} className="text-gray-400 bg-gray-800 px-3 py-1 rounded-full text-center text-sm">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 Valentine's by Peskaya. Made with ❤️ for Kenyan couples.</p>
          </div>
        </div>
      </footer>

      {/* CSS for animations */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes fall {
          0% { transform: translateY(-100px) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.3; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes messageSlide {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-fall {
          animation: fall linear infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
          opacity: 0;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-messageSlide {
          animation: messageSlide 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}