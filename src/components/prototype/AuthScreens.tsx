import { useState } from 'react';
import { Mail, Lock, User, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

export const LoginScreen = () => {
  const { navigateTo, setIsLoggedIn, setUser, user } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUser({ ...user, email, name: email.split('@')[0] });
    setIsLoggedIn(true);
    toast({ title: 'Welcome back!', description: 'Successfully signed in' });
    navigateTo('home');
    setIsLoading(false);
  };

  return (
    <div className="h-full bg-card flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
          <Sparkles size={32} className="text-accent" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
        <p className="text-muted-foreground text-sm">Sign in to continue</p>
      </div>
      
      <div className="px-8 pb-12">
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Email</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder="email@example.com"
              className="pl-11 h-12"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        
        <div className="mb-6">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Password</label>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="pl-11 pr-11 h-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="text-right mt-2">
            <button className="text-xs text-accent hover:underline">Forgot Password?</button>
          </div>
        </div>
        
        <Button className="w-full h-12 text-base" onClick={handleLogin} disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
        
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or continue with</span>
          <div className="flex-1 h-px bg-border" />
        </div>
        
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 h-12" onClick={() => { setIsLoggedIn(true); navigateTo('home'); }}>
            Google
          </Button>
          <Button variant="outline" className="flex-1 h-12" onClick={() => { setIsLoggedIn(true); navigateTo('home'); }}>
            Apple
          </Button>
        </div>
        
        <p className="text-center mt-8 text-sm text-muted-foreground">
          Don't have an account?{' '}
          <button className="text-accent font-semibold hover:underline" onClick={() => navigateTo('signup')}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export const SignUpScreen = () => {
  const { navigateTo, setIsLoggedIn, setUser, user } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    if (!agreed) {
      toast({ title: 'Please agree to the terms', variant: 'destructive' });
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUser({ ...user, name, email });
    setIsLoggedIn(true);
    toast({ title: 'Account created!', description: 'Welcome to StyleAI' });
    navigateTo('home');
    setIsLoading(false);
  };

  return (
    <div className="h-full bg-card flex flex-col">
      <div className="pt-12 pb-8 px-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Create Account</h1>
        <p className="text-muted-foreground text-sm">Join StyleAI for personalized recommendations</p>
      </div>
      
      <div className="flex-1 px-8">
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Full Name</label>
          <div className="relative">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Your name"
              className="pl-11 h-12"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Email</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder="email@example.com"
              className="pl-11 h-12"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Password</label>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="password"
              placeholder="••••••••"
              className="pl-11 h-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex items-start gap-3 mb-6">
          <button
            className={`w-5 h-5 rounded border-2 mt-0.5 flex items-center justify-center transition-colors ${
              agreed ? 'bg-accent border-accent' : 'border-border'
            }`}
            onClick={() => setAgreed(!agreed)}
          >
            {agreed && <span className="text-accent-foreground text-xs">✓</span>}
          </button>
          <p className="text-xs text-muted-foreground leading-relaxed">
            I agree to the <span className="text-accent">Terms of Service</span> and <span className="text-accent">Privacy Policy</span>
          </p>
        </div>
        
        <Button className="w-full h-12 text-base" onClick={handleSignUp} disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
        
        <p className="text-center mt-6 text-sm text-muted-foreground">
          Already have an account?{' '}
          <button className="text-accent font-semibold hover:underline" onClick={() => navigateTo('login')}>
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};
