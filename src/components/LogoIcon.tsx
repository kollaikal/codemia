
import React, { useEffect, useRef } from 'react';
import Logo from './Logo';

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
    
    // Draw 'C' letter in the center
    ctx.fillStyle = '#FFFFFF'; // White text
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('C', 16, 16);
    
    // Convert to PNG and update the favicon link
    const iconUrl = canvas.toDataURL('image/png');
    const faviconLinks = document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]');
    
    faviconLinks.forEach(link => {
      (link as HTMLLinkElement).href = iconUrl;
    });
    
    // Create a download link for potential saving (this will be commented out in production)
    // const downloadLink = document.createElement('a');
    // downloadLink.href = iconUrl;
    // downloadLink.download = 'logo-icon.png';
    // downloadLink.click();
  }, []);
  
  return <canvas ref={canvasRef} style={{ display: 'none' }} />;
};

export default LogoIcon;
