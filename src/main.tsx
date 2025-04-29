
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Get root element for React mounting
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

// Add error handling for uncaught errors
window.addEventListener('error', (event) => {
  console.error('Global error caught:', event.error);
  
  // Log auth related errors specifically
  if (event.error?.message?.includes('auth') || 
      event.error?.message?.includes('session') || 
      event.error?.message?.includes('token')) {
    console.error('Authentication error detected:', event.error);
  }
});

// Add error handling for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  
  // Log auth related rejections specifically
  if (event.reason?.message?.includes('auth') || 
      event.reason?.message?.includes('session') || 
      event.reason?.message?.includes('token')) {
    console.error('Authentication rejection detected:', event.reason);
  }
});

// Create React root and render app
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
