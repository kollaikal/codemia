
import { useTheme } from '@/contexts/ThemeContext';
import Auth from "./Auth";

const Login = () => {
  const { toggleDarkMode, isDarkMode } = useTheme();
  return <Auth type="login" toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
};

export default Login;
