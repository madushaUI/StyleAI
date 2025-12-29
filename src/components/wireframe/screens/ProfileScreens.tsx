import { User, Settings, ChevronRight, Camera, Edit2, Heart, Clock, Star, LogOut, Bell, Lock, HelpCircle, Moon } from 'lucide-react';
import { BottomNav, WireCard, PlaceholderImage, ListItem, HeaderBar, WireButton } from '../WireframeElements';

export const ProfileScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    <HeaderBar title="Profile" showMenu />
    
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Profile Header */}
      <div className="px-5 py-6 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <User size={32} className="text-muted-foreground" />
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-lg">
              <Camera size={14} className="text-accent-foreground" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold">Alex Johnson</h2>
            <p className="text-sm text-muted-foreground">alex@example.com</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={14} className="text-accent fill-accent" />
              <span className="text-xs font-medium">Premium Member</span>
            </div>
          </div>
          <button className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
            <Edit2 size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="px-5 py-4 grid grid-cols-3 gap-4 border-b border-border bg-card">
        <div className="text-center">
          <div className="text-2xl font-bold">24</div>
          <div className="text-xs text-muted-foreground">Saved Styles</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">12</div>
          <div className="text-xs text-muted-foreground">Try-Ons</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">8</div>
          <div className="text-xs text-muted-foreground">Collections</div>
        </div>
      </div>
      
      {/* Menu Items */}
      <div className="px-5 pt-4">
        <WireCard>
          <ListItem icon={<User size={18} />} title="My Analysis" subtitle="Face & body data" />
          <ListItem icon={<Heart size={18} />} title="Saved Styles" subtitle="24 items" />
          <ListItem icon={<Clock size={18} />} title="History" subtitle="Recent try-ons" />
          <ListItem icon={<Star size={18} />} title="Preferences" subtitle="Style preferences" showArrow />
        </WireCard>
        
        <WireCard className="mt-4">
          <ListItem icon={<Settings size={18} />} title="Settings" />
          <ListItem icon={<HelpCircle size={18} />} title="Help & Support" />
          <ListItem icon={<LogOut size={18} />} title="Sign Out" showArrow={false} />
        </WireCard>
      </div>
    </div>
    
    <BottomNav active="profile" />
  </div>
);

export const SavedStylesScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    <HeaderBar title="Saved Styles" showBack />
    
    {/* Tabs */}
    <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
      {['All', 'Hairstyles', 'Beards', 'Outfits'].map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
            i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {tab}
        </div>
      ))}
    </div>
    
    {/* Grid */}
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="relative">
            <PlaceholderImage className="aspect-[3/4] rounded-xl" />
            <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
              <Heart size={16} className="text-accent fill-accent" />
            </button>
          </div>
        ))}
      </div>
    </div>
    
    <BottomNav active="saved" />
  </div>
);

export const SettingsScreen = () => (
  <div className="h-full bg-background flex flex-col">
    <HeaderBar title="Settings" showBack />
    
    <div className="flex-1 overflow-y-auto px-5 pt-4">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Account</h3>
      <WireCard>
        <ListItem icon={<User size={18} />} title="Edit Profile" />
        <ListItem icon={<Lock size={18} />} title="Privacy & Security" />
        <ListItem icon={<Bell size={18} />} title="Notifications" />
      </WireCard>
      
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 mt-6">Preferences</h3>
      <WireCard>
        <ListItem icon={<Moon size={18} />} title="Appearance" subtitle="Light mode" />
        <ListItem icon={<Star size={18} />} title="Style Preferences" />
      </WireCard>
      
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 mt-6">Support</h3>
      <WireCard>
        <ListItem icon={<HelpCircle size={18} />} title="Help Center" />
        <ListItem icon={<Star size={18} />} title="Rate App" />
      </WireCard>
      
      <div className="mt-8 mb-8">
        <WireButton variant="outline">
          <LogOut size={18} /> Sign Out
        </WireButton>
      </div>
    </div>
  </div>
);
