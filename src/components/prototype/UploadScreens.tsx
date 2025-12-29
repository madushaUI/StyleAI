import { useRef, useState } from 'react';
import { Camera, Image, Check, ArrowLeft, Sparkles, Upload } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const HeaderBar = ({ title, onBack }: { title: string; onBack: () => void }) => (
  <div className="flex items-center gap-4 px-5 py-4 bg-card border-b border-border">
    <button onClick={onBack} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
      <ArrowLeft size={20} />
    </button>
    <h1 className="font-bold text-lg">{title}</h1>
  </div>
);

export const FaceUploadScreen = () => {
  const { goBack, navigateTo, setUploadedFaceImage, setAnalysisType, setIsAnalyzing } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (preview) {
      setUploadedFaceImage(preview);
      setAnalysisType('face');
      setIsAnalyzing(true);
      navigateTo('face-analysis');
    }
  };

  const simulateUpload = () => {
    setPreview('/placeholder.svg');
    toast({ title: 'Photo uploaded!', description: 'Ready for analysis' });
  };

  return (
    <div className="h-full bg-card flex flex-col">
      <HeaderBar title="Face Analysis" onBack={goBack} />
      
      <div className="flex-1 px-5 pt-8 pb-6 flex flex-col">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold mb-2">Upload Your Face Photo</h2>
          <p className="text-sm text-muted-foreground">
            We'll analyze your face shape, skin tone, and features
          </p>
        </div>
        
        {/* Upload Area */}
        <div 
          className={`flex-1 max-h-64 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors ${
            preview ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
          }`}
          onClick={() => fileInputRef.current?.click()}
        >
          {preview ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Check size={16} className="text-accent-foreground" />
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                <Upload size={32} className="text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">Tap to upload your photo</span>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        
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
          {preview ? (
            <Button className="w-full h-12 text-base" onClick={handleAnalyze}>
              <Sparkles size={18} className="mr-2" /> Analyze My Face
            </Button>
          ) : (
            <>
              <Button className="w-full h-12 text-base" onClick={simulateUpload}>
                <Camera size={18} className="mr-2" /> Take Photo
              </Button>
              <Button variant="outline" className="w-full h-12 text-base" onClick={() => fileInputRef.current?.click()}>
                <Image size={18} className="mr-2" /> Choose from Gallery
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const BodyUploadScreen = () => {
  const { goBack, navigateTo, setUploadedBodyImage, setAnalysisType, setIsAnalyzing } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (preview) {
      setUploadedBodyImage(preview);
      setAnalysisType('body');
      setIsAnalyzing(true);
      navigateTo('body-analysis');
    }
  };

  const simulateUpload = () => {
    setPreview('/placeholder.svg');
    toast({ title: 'Photo uploaded!', description: 'Ready for analysis' });
  };

  return (
    <div className="h-full bg-card flex flex-col">
      <HeaderBar title="Body Analysis" onBack={goBack} />
      
      <div className="flex-1 px-5 pt-8 pb-6 flex flex-col">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold mb-2">Upload Full Body Photo</h2>
          <p className="text-sm text-muted-foreground">
            We'll analyze your body shape, proportions, and skin tone
          </p>
        </div>
        
        {/* Upload Area */}
        <div 
          className={`flex-1 max-h-64 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors ${
            preview ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
          }`}
          onClick={() => fileInputRef.current?.click()}
        >
          {preview ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-24 h-40 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Check size={16} className="text-accent-foreground" />
              </div>
            </div>
          ) : (
            <>
              <div className="w-16 h-28 rounded-lg bg-muted flex items-center justify-center">
                <Upload size={28} className="text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">Tap to upload your photo</span>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        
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
          {preview ? (
            <Button className="w-full h-12 text-base" onClick={handleAnalyze}>
              <Sparkles size={18} className="mr-2" /> Analyze My Body
            </Button>
          ) : (
            <>
              <Button className="w-full h-12 text-base" onClick={simulateUpload}>
                <Camera size={18} className="mr-2" /> Take Photo
              </Button>
              <Button variant="outline" className="w-full h-12 text-base" onClick={() => fileInputRef.current?.click()}>
                <Image size={18} className="mr-2" /> Choose from Gallery
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const AnalysisLoadingScreen = ({ type }: { type: 'face' | 'body' }) => {
  const { navigateTo, setIsAnalyzing, setUser, user } = useApp();

  useState(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
      if (type === 'face') {
        setUser({
          ...user,
          faceAnalysis: {
            faceShape: 'Oval',
            skinTone: 'Warm',
            hairType: 'Thick',
          },
        });
        navigateTo('hairstyle-results');
      } else {
        setUser({
          ...user,
          bodyAnalysis: {
            bodyType: 'Athletic',
            height: 'Medium (5\'10")',
            skinTone: 'Warm Undertone',
          },
        });
        navigateTo('clothing-results');
      }
    }, 3000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="h-full bg-card flex flex-col items-center justify-center px-8">
      <div className="relative mb-8">
        <div className="w-48 h-48 rounded-3xl bg-muted flex items-center justify-center overflow-hidden relative">
          {type === 'face' ? (
            <div className="w-24 h-28 rounded-full bg-muted-foreground/30" />
          ) : (
            <div className="w-20 h-36 rounded-lg bg-muted-foreground/30" />
          )}
          <div className="absolute inset-0 bg-accent/10">
            <div className="absolute left-0 right-0 h-1 bg-accent animate-[scan_1.5s_ease-in-out_infinite]" />
          </div>
        </div>
        <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center animate-pulse">
          <Sparkles size={20} className="text-accent" />
        </div>
      </div>
      
      <h2 className="text-xl font-bold mb-2">Analyzing {type === 'face' ? 'Face' : 'Body'}...</h2>
      <p className="text-sm text-muted-foreground text-center">
        {type === 'face' 
          ? 'Detecting face shape, skin tone, and features'
          : 'Measuring proportions and analyzing body type'
        }
      </p>
      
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
};
