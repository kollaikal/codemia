
import React, { useEffect, useRef } from 'react';

// This component renders the Logo to a canvas and converts it to PNG for favicon use
const LogoIcon = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set canvas dimensions for the icon
    canvas.width = 32;
    canvas.height = 32;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas and set background
    ctx.fillStyle = '#4F46E5'; // Indigo background
    ctx.fillRect(0, 0, 32, 32);
    
    // Draw 'CM' letters in the center (Codemia)
    ctx.fillStyle = '#FFFFFF'; // White text
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CM', 16, 16);
    
    // Convert to PNG and update the favicon link
    const iconUrl = canvas.toDataURL('image/png');
    
    // Update all favicon links
    const links = document.querySelectorAll('link[rel*="icon"]');
    links.forEach(link => {
      (link as HTMLLinkElement).href = iconUrl;
    });
    
    // Create a new link if none exist
    if (links.length === 0) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.href = iconUrl;
      document.head.appendChild(link);
    }
    
    // Also update Apple touch icon if it exists
    const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (appleIcon) {
      (appleIcon as HTMLLinkElement).href = iconUrl;
    }
    
    // Update the page title to match our app
    document.title = 'Codemia - Learn SQL & Python Programming';
    
    // Update the meta tags
    updateMetaTags();
  }, []);
  
  const updateMetaTags = () => {
    // Remove default meta tags (if any)
    const metaTags = document.querySelectorAll('meta[property^="og:"]');
    metaTags.forEach(tag => tag.remove());
    
    // Create new meta tags for Codemia
    const metaProperties = [
      { property: 'og:title', content: 'Codemia - Interactive Coding Education' },
      { property: 'og:description', content: 'Master SQL & Python with interactive coding challenges, real-time feedback, and structured learning paths' },
      { property: 'og:url', content: window.location.origin },
      { property: 'og:type', content: 'website' }
    ];
    
    metaProperties.forEach(({ property, content }) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (existingTag) {
        existingTag.setAttribute('content', content);
      } else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    });
  };
  
  return <canvas ref={canvasRef} style={{ display: 'none' }} />;
};

export default LogoIcon;
