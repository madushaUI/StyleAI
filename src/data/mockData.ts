export const hairstyles = [
  { id: 'h1', name: 'Modern Fade', category: 'hairstyle' as const, match: 95, description: 'Clean and contemporary with gradual tapering' },
  { id: 'h2', name: 'Textured Crop', category: 'hairstyle' as const, match: 90, description: 'Textured top with short sides' },
  { id: 'h3', name: 'Side Part', category: 'hairstyle' as const, match: 85, description: 'Classic and professional look' },
  { id: 'h4', name: 'Buzz Cut', category: 'hairstyle' as const, match: 80, description: 'Low maintenance and bold' },
  { id: 'h5', name: 'Slick Back', category: 'hairstyle' as const, match: 75, description: 'Sleek and sophisticated' },
  { id: 'h6', name: 'French Crop', category: 'hairstyle' as const, match: 70, description: 'Short fringe with textured top' },
];

export const beardStyles = [
  { id: 'b1', name: 'Designer Stubble', category: 'beard' as const, match: 92, description: 'Short, well-maintained stubble' },
  { id: 'b2', name: 'Short Boxed', category: 'beard' as const, match: 88, description: 'Neat and shaped short beard' },
  { id: 'b3', name: 'Goatee', category: 'beard' as const, match: 84, description: 'Classic chin beard' },
  { id: 'b4', name: 'Full Beard', category: 'beard' as const, match: 80, description: 'Full coverage, well-groomed' },
  { id: 'b5', name: 'Circle Beard', category: 'beard' as const, match: 76, description: 'Connected mustache and chin beard' },
  { id: 'b6', name: 'Van Dyke', category: 'beard' as const, match: 72, description: 'Stylish disconnected goatee' },
];

export const clothingStyles = [
  { id: 'c1', name: 'Casual Friday', category: 'clothing' as const, match: 94, description: 'Relaxed yet put-together' },
  { id: 'c2', name: 'Smart Casual', category: 'clothing' as const, match: 91, description: 'Polished but comfortable' },
  { id: 'c3', name: 'Weekend Vibes', category: 'clothing' as const, match: 88, description: 'Effortlessly cool' },
  { id: 'c4', name: 'Office Ready', category: 'clothing' as const, match: 85, description: 'Professional and sharp' },
  { id: 'c5', name: 'Date Night', category: 'clothing' as const, match: 82, description: 'Stylish and romantic' },
  { id: 'c6', name: 'Street Style', category: 'clothing' as const, match: 79, description: 'Urban and trendy' },
];

export const faceAnalysisResults = {
  faceShape: 'Oval',
  skinTone: 'Warm',
  hairType: 'Thick',
  features: ['High cheekbones', 'Strong jawline', 'Balanced proportions'],
};

export const bodyAnalysisResults = {
  bodyType: 'Athletic',
  height: 'Medium (5\'10")',
  skinTone: 'Warm Undertone',
  recommendations: ['Fitted shirts', 'Slim-fit pants', 'V-neck tops'],
};

export const stylingTips = [
  'Use a matte pomade for texture',
  'Ask barber for a medium fade',
  'Works with most face shapes',
];
