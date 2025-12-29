import { Camera, Upload, Image, RotateCcw, Check, ArrowLeft, Sparkles, User } from 'lucide-react';
import { WireButton, HeaderBar, UploadArea, ProgressSteps } from '../WireframeElements';

export const FaceUploadScreen = () => (
  <div className="h-full bg-card flex flex-col">
    <HeaderBar title="Face Analysis" showBack />
    
    <div className="flex-1 px-5 pt-8 pb-6 flex flex-col">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold mb-2">Upload Your Face Photo</h2>
        <p className="text-sm text-muted-foreground">
          We'll analyze your face shape, skin tone, and features
        </p>
      </div>
      
      <UploadArea type="face" />
      
      {/* Tips */}
      <div className="mt-8 space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Face clearly visible, front-facing</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Good lighting, neutral background</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Remove glasses and accessories</span>
        </div>
      </div>
      
      <div className="mt-auto space-y-3">
        <WireButton variant="primary">
          <Camera size={18} /> Take Photo
        </WireButton>
        <WireButton variant="outline">
          <Image size={18} /> Choose from Gallery
        </WireButton>
      </div>
    </div>
  </div>
);

export const BodyUploadScreen = () => (
  <div className="h-full bg-card flex flex-col">
    <HeaderBar title="Body Analysis" showBack />
    
    <div className="flex-1 px-5 pt-8 pb-6 flex flex-col">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold mb-2">Upload Full Body Photo</h2>
        <p className="text-sm text-muted-foreground">
          We'll analyze your body shape, proportions, and skin tone
        </p>
      </div>
      
      <UploadArea type="body" />
      
      {/* Tips */}
      <div className="mt-8 space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Stand straight, arms relaxed</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Wear fitted clothing</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Check size={16} className="text-accent flex-shrink-0" />
          <span className="text-muted-foreground">Full body visible from head to feet</span>
        </div>
      </div>
      
      <div className="mt-auto space-y-3">
        <WireButton variant="primary">
          <Camera size={18} /> Take Photo
        </WireButton>
        <WireButton variant="outline">
          <Image size={18} /> Choose from Gallery
        </WireButton>
      </div>
    </div>
  </div>
);

export const AnalysisLoadingScreen = ({ type }: { type: 'face' | 'body' }) => (
  <div className="h-full bg-card flex flex-col items-center justify-center px-8">
    {/* Image being analyzed */}
    <div className="relative mb-8">
      <div className="w-48 h-48 rounded-3xl bg-muted flex items-center justify-center overflow-hidden">
        {type === 'face' ? (
          <div className="w-24 h-28 rounded-full bg-muted-foreground/30" />
        ) : (
          <div className="w-20 h-36 rounded-lg bg-muted-foreground/30" />
        )}
        
        {/* Scanning overlay */}
        <div className="absolute inset-0 bg-accent/10 flex items-center justify-center">
          <div className="absolute left-0 right-0 h-1 bg-accent animate-scan-line" />
        </div>
      </div>
      
      {/* Rotating sparkle */}
      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center animate-pulse">
        <Sparkles size={20} className="text-accent" />
      </div>
    </div>
    
    {/* Progress */}
    <div className="w-full max-w-xs mb-6">
      <ProgressSteps current={2} total={3} />
    </div>
    
    <h2 className="text-xl font-bold mb-2">Analyzing {type === 'face' ? 'Face' : 'Body'}...</h2>
    <p className="text-sm text-muted-foreground text-center">
      {type === 'face' 
        ? 'Detecting face shape, skin tone, and features'
        : 'Measuring proportions and analyzing body type'
      }
    </p>
    
    {/* Analysis steps */}
    <div className="mt-8 space-y-4 w-full max-w-xs">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
          <Check size={14} className="text-accent-foreground" />
        </div>
        <span className="text-sm">Photo uploaded</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center animate-pulse">
          <div className="w-2 h-2 rounded-full bg-accent-foreground" />
        </div>
        <span className="text-sm text-muted-foreground">
          {type === 'face' ? 'Analyzing facial features' : 'Measuring body proportions'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-muted" />
        <span className="text-sm text-muted-foreground">Generating recommendations</span>
      </div>
    </div>
  </div>
);
