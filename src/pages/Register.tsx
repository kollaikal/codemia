
import { useTheme } from '@/contexts/ThemeContext';
import Auth from './Auth';

export default function Register() {
  const { toggleDarkMode, isDarkMode } = useTheme();
  return <Auth type="register" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />;
}
