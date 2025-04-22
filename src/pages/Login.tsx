
import Auth from './Auth';
import { useTheme } from '@/contexts/ThemeContext';

export default function Login() {
  const { toggleDarkMode, isDarkMode } = useTheme();
  
  return <Auth type="login" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />;
}
