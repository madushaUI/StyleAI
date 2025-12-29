import { Sparkles, Camera, Wand2, Shirt, Scissors } from 'lucide-react';
import { WireButton, ProgressSteps, PlaceholderImage } from '../WireframeElements';

export const Onboarding1 = () => (
  <div className="h-full bg-card flex flex-col">
    {/* Illustration Area */}
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="relative">
        <div className="w-56 h-56 rounded-full bg-accent/10 flex items-center justify-center">
          <div className="w-40 h-40 rounded-full bg-accent/20 flex items-center justify-center">
            <Sparkles size={64} className="text-accent" />
          </div>
        </div>
        {/* Floating Icons */}
        <div className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl bg-card shadow-lg flex items-center justify-center">
          <Scissors size={24} className="text-foreground" />
        </div>
        <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-2xl bg-card shadow-lg flex items-center justify-center">
          <Shirt size={24} className="text-foreground" />
        </div>
      </div>
    </div>
    
    {/* Content */}
    <div className="px-8 pb-12">
      <ProgressSteps current={1} total={3} />
      <h2 className="text-2xl font-bold mt-8 mb-3">AI-Powered Style Recommendations</h2>
      <p className="text-muted-foreground text-sm leading-relaxed mb-8">
        Get personalized hairstyle, beard, and clothing recommendations tailored to your unique features.
      </p>
      <WireButton variant="primary">Continue</WireButton>
      <div className="text-center mt-4">
        <span className="text-sm text-muted-foreground">Skip</span>
      </div>
    </div>
  </div>
);

export const Onboarding2 = () => (
  <div className="h-full bg-card flex flex-col">
    {/* Illustration */}
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="relative w-full max-w-xs">
        {/* Phone with face scan */}
        <div className="w-48 h-64 mx-auto rounded-3xl border-4 border-foreground/20 bg-muted flex items-center justify-center relative overflow-hidden">
          <div className="w-24 h-28 rounded-xl bg-muted-foreground/20 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-muted-foreground/30" />
          </div>
          {/* Scan line animation */}
          <div className="absolute left-0 right-0 h-0.5 bg-accent animate-scan-line" />
        </div>
        {/* Result bubbles */}
        <div className="absolute -right-4 top-12 bg-card shadow-lg rounded-xl px-3 py-2 text-xs font-medium border border-border">
          Face Shape: Oval ✓
        </div>
        <div className="absolute -left-4 top-28 bg-card shadow-lg rounded-xl px-3 py-2 text-xs font-medium border border-border">
          Skin Tone: Warm ✓
        </div>
      </div>
    </div>
    
    {/* Content */}
    <div className="px-8 pb-12">
      <ProgressSteps current={2} total={3} />
      <h2 className="text-2xl font-bold mt-8 mb-3">Smart Face Analysis</h2>
      <p className="text-muted-foreground text-sm leading-relaxed mb-8">
        Our AI analyzes your face shape, skin tone, and features to suggest the perfect hairstyles and beard styles for you.
      </p>
      <WireButton variant="primary">Continue</WireButton>
      <div className="text-center mt-4">
        <span className="text-sm text-muted-foreground">Skip</span>
      </div>
    </div>
  </div>
);

export const Onboarding3 = () => (
  <div className="h-full bg-card flex flex-col">
    {/* Illustration */}
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
        <div className="aspect-[3/4] rounded-2xl bg-muted flex flex-col items-center justify-center gap-2 p-4">
          <Camera size={28} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground text-center">Take Photo</span>
        </div>
        <div className="aspect-[3/4] rounded-2xl bg-accent/10 border-2 border-accent border-dashed flex flex-col items-center justify-center gap-2 p-4">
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
    
    {/* Content */}
    <div className="px-8 pb-12">
      <ProgressSteps current={3} total={3} />
      <h2 className="text-2xl font-bold mt-8 mb-3">Try Before You Style</h2>
      <p className="text-muted-foreground text-sm leading-relaxed mb-8">
        Upload your photo and see how different hairstyles, beards, and outfits look on you with our virtual try-on feature.
      </p>
      <WireButton variant="primary">Get Started</WireButton>
    </div>
  </div>
);
