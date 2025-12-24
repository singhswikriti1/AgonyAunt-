import { Heart, Sparkles, Star } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-16 px-4 bg-gradient-to-b from-background to-crimson-dark/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-tacky-pink to-gold" />
      <div className="absolute top-10 right-10 text-4xl animate-bounce-slow">🎄</div>
      <div className="absolute bottom-10 left-10 text-4xl spin-slow">⭐</div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <h2 className="text-4xl md:text-6xl font-lobster text-transparent bg-clip-text bg-gradient-to-r from-gold via-tacky-pink to-gold mb-4">
            The Founder
          </h2>
          <div className="inline-block p-1 bg-gradient-to-r from-gold via-tacky-pink to-gold rounded-full mb-6">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-card flex items-center justify-center text-6xl border-4 border-dashed border-crimson">
              👑
            </div>
          </div>
          <h3 className="text-3xl md:text-4xl font-fancy font-bold text-foreground mb-2">
            Swikriti Singh
          </h3>
          <p className="text-gold font-comic text-lg mb-4">
            Chief Chaos Officer & Professional Disappointment Dealer
          </p>
          <p className="text-muted-foreground font-comic max-w-xl mx-auto">
            "I made this website because I believe everyone deserves to feel confused, 
            judged, and slightly worse about their life choices. You're welcome." ✨
          </p>
        </div>

        <div className="border-t-2 border-dashed border-gold pt-8 mt-8">
          <div className="flex flex-wrap justify-center gap-4 mb-6 text-3xl">
            <span className="animate-bounce-slow" style={{ animationDelay: '0s' }}>🎅</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.1s' }}>🎄</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>⭐</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.3s' }}>🎁</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>❄️</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.5s' }}>🦌</span>
            <span className="animate-bounce-slow" style={{ animationDelay: '0.6s' }}>🔔</span>
          </div>
          
          <p className="text-foreground font-lobster text-2xl mb-4">
            <Sparkles className="inline w-5 h-5 text-gold mr-2" />
            AgonyAunt
            <Sparkles className="inline w-5 h-5 text-gold ml-2" />
          </p>
          <p className="text-muted-foreground font-comic text-sm">
            © {new Date().getFullYear()} AgonyAunt. All rights reserved. None of this is advice.
          </p>
          <p className="text-tacky-pink font-comic text-xs mt-2">
            Made with <Heart className="inline w-4 h-4 text-crimson-light" fill="currentColor" /> and questionable decisions
          </p>
        </div>
      </div>
    </footer>
  );
}
