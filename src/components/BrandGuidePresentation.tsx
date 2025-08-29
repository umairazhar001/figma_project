import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, X, Palette, Type, Image, Layout } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const BrandGuidePresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, title: "Cover", icon: Layout },
    { id: 2, title: "Logo Usage", icon: Layout },
    { id: 3, title: "Color Palette", icon: Palette },
    { id: 4, title: "Typography", icon: Type },
    { id: 5, title: "Imagery", icon: Image },
    { id: 6, title: "Brand Applications", icon: Layout }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Cover Slide
  const CoverSlide = () => (
    <div className="h-full bg-gradient-to-br from-green-600 via-emerald-600 to-green-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <ImageWithFallback 
        src="https://images.unsplash.com/photo-1653836381322-ea74c1e4b38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsZWF2ZXMlMjBzdW5saWdodCUyMGdyZWVufGVufDF8fHx8MTc1NjQ0MzE1MXww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Nature leaves with sunlight"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-12">
        <div className="mb-8">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-2xl">
            <div className="text-4xl text-green-600 font-black">B</div>
          </div>
          <h1 className="text-6xl font-black mb-4 tracking-tight">BLOOM</h1>
          <h2 className="text-3xl font-light mb-8 opacity-90">Creative Studio</h2>
        </div>
        <p className="text-xl font-light max-w-2xl mb-12 opacity-90">
          Growing brands through authentic storytelling and sustainable design
        </p>
        <div className="flex items-center gap-6 text-sm opacity-75">
          <span>Brand Guidelines 2025</span>
          <span>•</span>
          <span>Version 1.0</span>
        </div>
      </div>
    </div>
  );

  // Logo Usage Slide
  const LogoSlide = () => (
    <div className="h-full bg-gray-50 p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Logo Usage</h1>
        <p className="text-gray-600 mb-12">Primary logo variations and usage guidelines</p>
        
        <div className="grid grid-cols-3 gap-8 mb-12">
          {/* Primary Logo */}
          <Card className="p-8 bg-white">
            <h3 className="text-lg font-semibold mb-6 text-center">Primary Logo</h3>
            <div className="bg-gray-100 rounded-lg p-8 mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-3 mx-auto">
                  <span className="text-2xl text-white font-black">B</span>
                </div>
                <div className="text-xl font-black text-gray-900">BLOOM</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center">Use on light backgrounds</p>
          </Card>

          {/* Secondary Logo */}
          <Card className="p-8 bg-white">
            <h3 className="text-lg font-semibold mb-6 text-center">Secondary Logo</h3>
            <div className="bg-green-600 rounded-lg p-8 mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-3 mx-auto">
                  <span className="text-2xl text-green-600 font-black">B</span>
                </div>
                <div className="text-xl font-black text-white">BLOOM</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center">Use on dark backgrounds</p>
          </Card>

          {/* Monochrome Logo */}
          <Card className="p-8 bg-white">
            <h3 className="text-lg font-semibold mb-6 text-center">Monochrome</h3>
            <div className="bg-gray-100 rounded-lg p-8 mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center mb-3 mx-auto">
                  <span className="text-2xl text-white font-black">B</span>
                </div>
                <div className="text-xl font-black text-gray-900">BLOOM</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center">One color applications</p>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Clear Space */}
          <Card className="p-8 bg-white">
            <h3 className="text-lg font-semibold mb-6">Clear Space</h3>
            <div className="bg-gray-100 rounded-lg p-8 relative">
              <div className="text-center relative">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-lg text-white font-black">B</span>
                </div>
                <div className="text-base font-black text-gray-900">BLOOM</div>
                {/* Grid overlay */}
                <div className="absolute inset-0 border-2 border-dashed border-green-300 opacity-50"></div>
                <div className="absolute -top-4 -left-4 -right-4 -bottom-4 border border-green-300 opacity-30"></div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">Minimum clear space equals the height of the icon</p>
          </Card>

          {/* Incorrect Usage */}
          <Card className="p-8 bg-white">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <X className="w-5 h-5 text-red-500" />
              Incorrect Usage
            </h3>
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-sm text-red-700">Don't stretch or distort the logo</span>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-sm text-red-700">Don't change logo colors</span>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-sm text-red-700">Don't add effects or shadows</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );

  // Color Palette Slide
  const ColorSlide = () => (
    <div className="h-full bg-white p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Color Palette</h1>
        <p className="text-gray-600 mb-12">Our brand colors create a modern, professional, and trustworthy identity</p>
        
        {/* Primary Colors */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Primary Colors</h2>
          <div className="grid grid-cols-3 gap-6">
            <Card className="overflow-hidden">
              <div className="h-32 bg-green-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Bloom Green</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>HEX: #16A34A</div>
                  <div>RGB: 22, 163, 74</div>
                  <div>HSL: 142, 76%, 36%</div>
                </div>
              </div>
            </Card>
            
            <Card className="overflow-hidden">
              <div className="h-32 bg-emerald-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Bloom Emerald</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>HEX: #059669</div>
                  <div>RGB: 5, 150, 105</div>
                  <div>HSL: 160, 94%, 30%</div>
                </div>
              </div>
            </Card>
            
            <Card className="overflow-hidden">
              <div className="h-32 bg-gray-900"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Bloom Dark</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>HEX: #111827</div>
                  <div>RGB: 17, 24, 39</div>
                  <div>HSL: 220, 39%, 11%</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Secondary Colors */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Secondary Colors</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: "Light Green", color: "bg-green-100", hex: "#DCFCE7" },
              { name: "Light Emerald", color: "bg-emerald-100", hex: "#D1FAE5" },
              { name: "Light Gray", color: "bg-gray-100", hex: "#F3F4F6" },
              { name: "White", color: "bg-white border", hex: "#FFFFFF" }
            ].map((color) => (
              <Card key={color.name} className="overflow-hidden">
                <div className={`h-20 ${color.color}`}></div>
                <div className="p-4">
                  <h4 className="font-medium text-sm mb-1">{color.name}</h4>
                  <div className="text-xs text-gray-600">{color.hex}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Usage Guidelines */}
        <div className="grid grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              Color Usage Guidelines
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Use Bloom Green as the primary brand color</li>
              <li>• Emerald adds freshness and vitality</li>
              <li>• Dark gray for professional text</li>
              <li>• Light colors for backgrounds and accents</li>
            </ul>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Accessibility</h3>
            <div className="space-y-3">
              <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50">
                WCAG AA Compliant
              </Badge>
              <p className="text-sm text-gray-600">
                All color combinations meet minimum contrast ratios for accessibility standards.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );

  // Typography Slide
  const TypographySlide = () => (
    <div className="h-full bg-gray-50 p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Typography</h1>
        <p className="text-gray-600 mb-12">Clear, modern typography that communicates professionalism and accessibility</p>
        
        <div className="grid grid-cols-2 gap-12">
          {/* Primary Font */}
          <div>
            <Card className="p-8 mb-8 bg-white">
              <h2 className="text-2xl font-semibold mb-6">Primary Typeface</h2>
              <div className="space-y-6">
                <div>
                  <h1 className="text-5xl font-black text-gray-900 mb-2">Inter</h1>
                  <p className="text-gray-600">Modern, clean, and highly legible</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-medium mb-2">Weights Available:</div>
                    <div className="space-y-1 text-gray-600">
                      <div className="font-light">Light (300)</div>
                      <div className="font-normal">Regular (400)</div>
                      <div className="font-medium">Medium (500)</div>
                      <div className="font-semibold">Semibold (600)</div>
                      <div className="font-bold">Bold (700)</div>
                      <div className="font-black">Black (900)</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-medium mb-2">Character Set:</div>
                    <div className="space-y-1 text-gray-600">
                      <div>A-Z, a-z</div>
                      <div>0-9</div>
                      <div>Punctuation</div>
                      <div>Special Characters</div>
                      <div>Multiple Languages</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Type Hierarchy */}
          <div>
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-semibold mb-6">Type Hierarchy</h2>
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <h1 className="text-4xl font-black text-gray-900 mb-1">Heading 1</h1>
                  <p className="text-sm text-gray-500">36px / Bold / Line height 1.2</p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-3xl font-semibold text-gray-900 mb-1">Heading 2</h2>
                  <p className="text-sm text-gray-500">30px / Semibold / Line height 1.3</p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <h3 className="text-2xl font-medium text-gray-900 mb-1">Heading 3</h3>
                  <p className="text-sm text-gray-500">24px / Medium / Line height 1.4</p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-lg text-gray-900 mb-1">Body Large</p>
                  <p className="text-sm text-gray-500">18px / Regular / Line height 1.6</p>
                </div>
                
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-base text-gray-900 mb-1">Body Regular</p>
                  <p className="text-sm text-gray-500">16px / Regular / Line height 1.5</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">Caption Text</p>
                  <p className="text-xs text-gray-500">14px / Regular / Line height 1.4</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Usage Examples */}
        <Card className="mt-8 p-8 bg-white">
          <h2 className="text-2xl font-semibold mb-6">Typography in Action</h2>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Article Layout</h3>
              <div className="space-y-3">
                <h1 className="text-2xl font-black text-gray-900">The Future of Design</h1>
                <p className="text-gray-600">
                  Design is evolving at an unprecedented pace. With new technologies and methodologies emerging every day, we must adapt and grow.
                </p>
                <p className="text-sm text-gray-500">Published on March 15, 2025</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Interface Elements</h3>
              <div className="space-y-3">
                <Button className="bg-green-600 hover:bg-green-700">Primary Button</Button>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Navigation Item</span>
                  <Badge>New</Badge>
                </div>
                <p className="text-xs text-gray-500">Helper text and captions</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  // Imagery Slide
  const ImagerySlide = () => (
    <div className="h-full bg-white p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Imagery & Iconography</h1>
        <p className="text-gray-600 mb-12">Visual elements that support and enhance our brand identity</p>
        
        <div className="grid grid-cols-2 gap-12">
          {/* Photography Style */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Photography Style</h2>
            <Card className="overflow-hidden mb-6">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1754490792282-2890955949be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ2VvbWV0cmljJTIwcGF0dGVybnN8ZW58MXx8fHwxNzU2NDQyNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Geometric patterns"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold mb-3">Visual Characteristics</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Clean, minimalist compositions</li>
                  <li>• Geometric shapes and patterns</li>
                  <li>• Modern workspace environments</li>
                  <li>• Natural lighting preferred</li>
                  <li>• Focus on innovation and creativity</li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Iconography */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Iconography</h2>
            <Card className="p-8">
              <h3 className="font-semibold mb-6">Icon Style</h3>
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Layout className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Design</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Palette className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Creative</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Type className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Typography</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Image className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Visual</p>
                </div>
              </div>
              
              <div className="space-y-3 text-sm text-gray-600">
                <h4 className="font-medium text-gray-900">Icon Guidelines:</h4>
                <ul className="space-y-1">
                  <li>• 24px standard size</li>
                  <li>• 2px stroke weight</li>
                  <li>• Rounded corners (2px radius)</li>
                  <li>• Consistent optical alignment</li>
                  <li>• Use brand colors only</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>

        {/* Image Treatment */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Image Treatment Guidelines</h2>
          <div className="grid grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                Recommended
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• High contrast and clarity</li>
                <li>• Consistent color grading</li>
                <li>• Professional composition</li>
                <li>• Authentic, unposed moments</li>
              </ul>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                Avoid
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Over-saturated colors</li>
                <li>• Cluttered compositions</li>
                <li>• Stock photo clichés</li>
                <li>• Heavy filters or effects</li>
              </ul>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Dimensions</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Social: 1080x1080px</div>
                <div>Web Hero: 1920x1080px</div>
                <div>Blog: 800x450px</div>
                <div>Profile: 400x400px</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );

  // Brand Applications Slide
  const ApplicationsSlide = () => (
    <div className="h-full bg-gray-50 p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Brand Applications</h1>
        <p className="text-gray-600 mb-12">Real-world examples of how our brand comes to life across different touchpoints</p>
        
        <div className="grid grid-cols-2 gap-12">
          {/* Business Card */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Business Card</h2>
            <Card className="overflow-hidden bg-white">
              <div className="relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1624567881801-a5a85867d990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmQlMjBtb2NrdXB8ZW58MXx8fHwxNzU2NDA2MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business card mockup"
                  className="w-full h-64 object-cover"
                />
                {/* Business Card Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-6 shadow-xl max-w-sm w-full mx-4">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-black text-lg">B</span>
                      </div>
                      <div>
                        <div className="font-black text-gray-900">BLOOM</div>
                        <div className="text-sm text-gray-600">Creative Studio</div>
                      </div>
                    </div>
                    <div className="text-sm space-y-1">
                      <div className="font-semibold text-gray-900">Sarah Johnson</div>
                      <div className="text-gray-600">Creative Director</div>
                      <div className="text-gray-600">hello@bloomstudio.com</div>
                      <div className="text-gray-600">+1 (555) 123-4567</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold mb-3">Specifications</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Size: 3.5" × 2" (89mm × 51mm)</div>
                  <div>Material: Premium matte cardstock</div>
                  <div>Finish: Spot UV on logo</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Social Media</h2>
            <Card className="overflow-hidden bg-white">
              <div className="relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1690983320828-c01b88baacb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBtb2NrdXB8ZW58MXx8fHwxNzU2NDQyNjE1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Social media mockup"
                  className="w-full h-64 object-cover"
                />
                {/* Social Post Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 shadow-xl max-w-sm w-full mx-4 text-white text-center">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <span className="text-2xl text-green-600 font-black">B</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Ready to Grow Your Brand?</h3>
                    <p className="text-green-100 mb-6">Let's bloom together and create something beautiful.</p>
                    <div className="bg-white/20 rounded-xl px-4 py-2 text-sm">
                      Get Started Today
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold mb-3">Platform Guidelines</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Instagram: 1080×1080px</div>
                  <div>LinkedIn: 1200×627px</div>
                  <div>Twitter: 1200×675px</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Applications */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Additional Applications</h2>
          <div className="grid grid-cols-3 gap-6">
            <Card className="p-6 bg-white">
              <h3 className="font-semibold mb-4">Website Header</h3>
              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-black text-sm">B</span>
                    </div>
                    <span className="font-black text-gray-900">BLOOM</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Clean, minimal navigation with prominent logo placement</p>
            </Card>

            <Card className="p-6 bg-white">
              <h3 className="font-semibold mb-4">Email Signature</h3>
              <div className="bg-gray-100 rounded-lg p-4 mb-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center">
                    <span className="text-white font-black text-xs">B</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">John Smith</div>
                    <div className="text-gray-600">Senior Designer</div>
                    <div className="text-green-600">bloomstudio.com</div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Professional email signatures with consistent branding</p>
            </Card>

            <Card className="p-6 bg-white">
              <h3 className="font-semibold mb-4">Presentation Cover</h3>
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg p-4 mb-4 text-white text-center">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-green-600 font-black text-sm">B</span>
                </div>
                <div className="font-black text-sm">PROJECT</div>
                <div className="font-black text-sm">PROPOSAL</div>
              </div>
              <p className="text-sm text-gray-600">Bold, engaging presentation templates</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <CoverSlide />;
      case 1: return <LogoSlide />;
      case 2: return <ColorSlide />;
      case 3: return <TypographySlide />;
      case 4: return <ImagerySlide />;
      case 5: return <ApplicationsSlide />;
      default: return <CoverSlide />;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex">
      {/* Sidebar Navigation */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">B</span>
            </div>
            <div>
              <div className="font-black text-gray-900">BLOOM</div>
              <div className="text-sm text-gray-600">Brand Guidelines</div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Slide {currentSlide + 1} of {slides.length}
          </div>
        </div>
        
        <div className="flex-1 p-4">
          <div className="space-y-2">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(index)}
                  className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                    currentSlide === index
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex-1"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex-1"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 overflow-auto">
          {renderSlide()}
        </div>
      </div>
    </div>
  );
};

export default BrandGuidePresentation;