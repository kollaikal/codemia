
import Auth from './Auth';
import { useTheme } from '@/contexts/ThemeContext';

export default function Register() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  return <Auth type="register" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />;
}
