import { Sparkles, Camera, Wand2, Shirt, Scissors } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';

const ProgressDots = ({ current, total }: { current: number; total: number }) => (
  <div className="flex gap-2 justify-center">
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        className={`h-2 rounded-full transition-all duration-300 ${
          i === current - 1 ? 'w-6 bg-accent' : 'w-2 bg-muted'
        }`}
      />
    ))}
  </div>
);

export const Onboarding1 = () => {
  const { navigateTo } = useApp();

  return (
    <div className="h-full bg-card flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="relative">
          <div className="w-56 h-56 rounded-full bg-accent/10 flex items-center justify-center animate-pulse">
            <div className="w-40 h-40 rounded-full bg-accent/20 flex items-center justify-center">
              <Sparkles size={64} className="text-accent" />
            </div>
          </div>
          <div className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl bg-card shadow-lg flex items-center justify-center animate-bounce">
            <Scissors size={24} className="text-foreground" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-2xl bg-card shadow-lg flex items-center justify-center animate-bounce" style={{ animationDelay: '0.2s' }}>
            <Shirt size={24} className="text-foreground" />
          </div>
        </div>
      </div>
      
      <div className="px-8 pb-12">
        <ProgressDots current={1} total={3} />
        <h2 className="text-2xl font-bold mt-8 mb-3">AI-Powered Style Recommendations</h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Get personalized hairstyle, beard, and clothing recommendations tailored to your unique features.
        </p>
        <Button className="w-full h-12 text-base" onClick={() => navigateTo('onboarding2')}>
          Continue
        </Button>
        <button 
          className="w-full text-center mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => navigateTo('login')}
        >
          Skip
        </button>
      </div>
    </div>
  );
};

export const Onboarding2 = () => {
  const { navigateTo } = useApp();

  return (
    <div className="h-full bg-card flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="relative w-full max-w-xs">
          <div className="w-48 h-64 mx-auto rounded-3xl border-4 border-foreground/20 bg-muted flex items-center justify-center relative overflow-hidden">
            <div className="w-24 h-28 rounded-xl bg-muted-foreground/20 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-muted-foreground/30" />
            </div>
            <div className="absolute left-0 right-0 h-0.5 bg-accent animate-[scan_2s_ease-in-out_infinite]" />
          </div>
          <div className="absolute -right-4 top-12 bg-card shadow-lg rounded-xl px-3 py-2 text-xs font-medium border border-border animate-fade-in">
            Face Shape: Oval ✓
          </div>
          <div className="absolute -left-4 top-28 bg-card shadow-lg rounded-xl px-3 py-2 text-xs font-medium border border-border animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Skin Tone: Warm ✓
          </div>
        </div>
      </div>
      
      <div className="px-8 pb-12">
        <ProgressDots current={2} total={3} />
        <h2 className="text-2xl font-bold mt-8 mb-3">Smart Face Analysis</h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Our AI analyzes your face shape, skin tone, and features to suggest the perfect hairstyles and beard styles for you.
        </p>
        <Button className="w-full h-12 text-base" onClick={() => navigateTo('onboarding3')}>
          Continue
        </Button>
        <button 
          className="w-full text-center mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => navigateTo('login')}
        >
          Skip
        </button>
      </div>
    </div>
  );
};

export const Onboarding3 = () => {
  const { navigateTo } = useApp();

  return (
    <div className="h-full bg-card flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
          <div className="aspect-[3/4] rounded-2xl bg-muted flex flex-col items-center justify-center gap-2 p-4">
            <Camera size={28} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground text-center">Take Photo</span>
          </div>
          <div className="aspect-[3/4] rounded-2xl bg-accent/10 border-2 border-accent border-dashed flex flex-col items-center justify-center gap-2 p-4 animate-pulse">
            <Wand2 size={28} className="text-accent" />
            <span className="text-xs text-accent text-center font-medium">AI Analyzes</span>
          </div>
          <div className="col-span-2 h-24 rounded-2xl bg-muted flex items-center justify-center gap-4 px-4">
            <div className="w-14 h-14 rounded-xl bg-muted-foreground/20" />
            <div className="w-14 h-14 rounded-xl bg-muted-foreground/20" />
            <div className="w-14 h-14 rounded-xl bg-muted-foreground/20" />
            <span className="text-xs text-muted-foreground">Results</span>
          </div>
        </div>
      </div>
      
      <div className="px-8 pb-12">
        <ProgressDots current={3} total={3} />
        <h2 className="text-2xl font-bold mt-8 mb-3">Try Before You Style</h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Upload your photo and see how different hairstyles, beards, and outfits look on you with our virtual try-on feature.
        </p>
        <Button className="w-full h-12 text-base" onClick={() => navigateTo('login')}>
          Get Started
        </Button>
      </div>
    </div>
  );
};
