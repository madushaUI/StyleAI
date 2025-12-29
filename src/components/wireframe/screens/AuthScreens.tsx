import { Mail, Lock, User, Sparkles } from 'lucide-react';
import { WireButton, TextLine } from '../WireframeElements';

export const LoginScreen = () => (
  <div className="h-full bg-card flex flex-col">
    {/* Header */}
    <div className="flex-1 flex flex-col items-center justify-center px-8">
      {/* Logo */}
      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
        <Sparkles size={32} className="text-accent" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
      <p className="text-muted-foreground text-sm">Sign in to continue</p>
    </div>
    
    {/* Form */}
    <div className="px-8 pb-12">
      {/* Email Input */}
      <div className="mb-4">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Email</label>
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-secondary/30">
          <Mail size={18} className="text-muted-foreground" />
          <span className="text-muted-foreground text-sm">email@example.com</span>
        </div>
      </div>
      
      {/* Password Input */}
      <div className="mb-6">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Password</label>
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-secondary/30">
          <Lock size={18} className="text-muted-foreground" />
          <span className="text-muted-foreground text-sm">••••••••</span>
        </div>
        <div className="text-right mt-2">
          <span className="text-xs text-accent">Forgot Password?</span>
        </div>
      </div>
      
      <WireButton variant="primary">Sign In</WireButton>
      
      {/* Divider */}
      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <div className="flex-1 h-px bg-border" />
      </div>
      
      {/* Social Buttons */}
      <div className="flex gap-4">
        <div className="flex-1 py-3 rounded-xl border border-border flex items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-muted-foreground/20" />
        </div>
        <div className="flex-1 py-3 rounded-xl border border-border flex items-center justify-center">
          <div className="w-5 h-5 rounded bg-muted-foreground/20" />
        </div>
      </div>
      
      {/* Sign Up Link */}
      <p className="text-center mt-8 text-sm text-muted-foreground">
        Don't have an account? <span className="text-accent font-semibold">Sign Up</span>
      </p>
    </div>
  </div>
);

export const SignUpScreen = () => (
  <div className="h-full bg-card flex flex-col">
    {/* Header */}
    <div className="pt-12 pb-8 px-8 text-center">
      <h1 className="text-2xl font-bold mb-2">Create Account</h1>
      <p className="text-muted-foreground text-sm">Join StyleAI for personalized recommendations</p>
    </div>
    
    {/* Form */}
    <div className="flex-1 px-8">
      {/* Name Input */}
      <div className="mb-4">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Full Name</label>
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-secondary/30">
          <User size={18} className="text-muted-foreground" />
          <span className="text-muted-foreground text-sm">Your name</span>
        </div>
      </div>
      
      {/* Email Input */}
      <div className="mb-4">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Email</label>
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-secondary/30">
          <Mail size={18} className="text-muted-foreground" />
          <span className="text-muted-foreground text-sm">email@example.com</span>
        </div>
      </div>
      
      {/* Password Input */}
      <div className="mb-4">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Password</label>
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-secondary/30">
          <Lock size={18} className="text-muted-foreground" />
          <span className="text-muted-foreground text-sm">••••••••</span>
        </div>
      </div>
      
      {/* Terms */}
      <div className="flex items-start gap-3 mb-6">
        <div className="w-5 h-5 rounded border-2 border-border mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          I agree to the <span className="text-accent">Terms of Service</span> and <span className="text-accent">Privacy Policy</span>
        </p>
      </div>
      
      <WireButton variant="primary">Create Account</WireButton>
      
      {/* Sign In Link */}
      <p className="text-center mt-6 text-sm text-muted-foreground">
        Already have an account? <span className="text-accent font-semibold">Sign In</span>
      </p>
    </div>
  </div>
);
