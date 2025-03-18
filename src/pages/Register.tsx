
import Auth from './Auth';
import { useTheme } from '@/contexts/ThemeContext';
import { DarkModeProps } from '@/types/common';

// Define interface extending DarkModeProps
interface RegisterProps extends DarkModeProps {}

export default function Register({ toggleDarkMode, isDarkMode }: RegisterProps) {
  return <Auth type="register" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />;
}
