
import Auth from './Auth';
import { useTheme } from '@/contexts/ThemeContext';
import { DarkModeProps } from '@/types/common';

// Define interface extending DarkModeProps
interface LoginProps extends DarkModeProps {}

export default function Login({ toggleDarkMode, isDarkMode }: LoginProps) {
  return <Auth type="login" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />;
}
