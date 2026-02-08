import React, { useState } from 'react';
import { DynamicNavigation } from '@/components/lightswind/dynamic-navigation';
import { Home, ShoppingCart, Info, Phone } from 'lucide-react';

const Header = () => {
  // State for configurable properties
  const [theme, setTheme] = useState("dark");

  const [glowIntensity, setGlowIntensity] = useState(5);
  const [showLabelsOnMobile, setShowLabelsOnMobile] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState('#000000');
  const [textColor, setTextColor] = useState('#ffffff');
  const [highlightColor, setHighlightColor] = useState('rgba(255, 255, 255, 0.1)');
  const [activeLink, setActiveLink] = useState('home');
  const [enableRipple, setEnableRipple] = useState(true);

  // Navigation links with icons
  const links = [
    { id: 'home', label: 'Home', href: '#', icon: <Home className="size-5" /> },
    { id: 'shop', label: 'Shop', href: '#', icon: <ShoppingCart className="size-5" /> },
    { id: 'about', label: 'About', href: '#', icon: <Info className="size-5" /> },
    { id: 'contact', label: 'Contact', href: '#', icon: <Phone className="size-5" /> },
  ];
  
  return (
    <div className="w-full max-w-[2500px] mx-auto p-6" style={{ position: 'fixed', top: 0, left: 0, zIndex: 1000,   }}>
      
          <div className="flex justify-center items-center w-full" >
            <div className="w-full max-w-xl">
              <DynamicNavigation
                links={links}
                theme={theme}
                backgroundColor={theme === 'custom' ? backgroundColor : undefined}
                textColor={theme === 'custom' ? textColor : undefined}
                highlightColor={theme === 'custom' ? highlightColor : undefined}
                glowIntensity={glowIntensity}
                showLabelsOnMobile={showLabelsOnMobile}
                onLinkClick={(id) => setActiveLink(id)}
                activeLink={activeLink}
                enableRipple={enableRipple}
              />
            </div>
          </div>
    </div>
  );
};

export default Header;


        {/* <nav className="fixed top-3 left-1/3 w-96 h-10 rounded-xl flex justify-between items-center px-8 py-4 bg-black/50 z-20">
          <div className="flex space-x-4 mx-auto">
            <Link href="/" className="text-white hover:text-gray-300">
              Why choose Us
            </Link>
            <Link href="/" className="text-white hover:text-gray-300">
              Contact Us
            </Link>
            <Link href="/about" className="text-white hover:text-gray-300">
              About Us
            </Link>
          </div>
        </nav> */}
