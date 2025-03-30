import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import AuthGuard from '@/components/AuthGuard';
import { DarkModeProps } from '@/types/common';
import { useTheme } from '@/contexts/ThemeContext';

export default function UpdateProfile({ toggleDarkMode, isDarkMode }: DarkModeProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  useEffect(() => {
    if (user) {
      setEmail(user.email || '');
      
      const loadProfile = async () => {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('username')
            .eq('id', user.id)
            .single();
            
          if (data && !error) {
            setUsername(data.username || '');
          } else if (user.user_metadata?.username) {
            setUsername(user.user_metadata.username);
          }
        } catch (error) {
          console.error('Error loading profile:', error);
        }
      };
      
      loadProfile();
    }
  }, [user]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (password && password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      
      if (username && user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ username })
          .eq('id', user.id);
          
        if (profileError) throw profileError;
      }
      
      if (password) {
        const { error: passwordError } = await supabase.auth.updateUser({
          password
        });
        
        if (passwordError) throw passwordError;
      }
      
      if (username && user) {
        const { error: metadataError } = await supabase.auth.updateUser({
          data: { username }
        });
        
        if (metadataError) throw metadataError;
      }
      
      const storedUser = localStorage.getItem("codemia_user");
      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          userData.name = username;
          localStorage.setItem("codemia_user", JSON.stringify(userData));
        } catch (e) {
          console.error("Error updating user data:", e);
        }
      }
      
      toast({
        title: "Profile updated",
        description: "Your profile has been successfully updated.",
      });
      
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Update error:', error);
      setError(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4 sm:p-6 md:p-8">
        <Button 
          onClick={finalToggleDarkMode} 
          variant="outline" 
          size="icon" 
          className="absolute top-4 right-4"
        >
          {finalIsDarkMode ? '☀️' : '🌙'}
        </Button>
        
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10"></div>
        
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-md flex items-center justify-center font-bold">
                CM
              </div>
              <span className="font-semibold text-lg">Codemia</span>
            </Link>
          </div>
          
          <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden animate-fade-in">
            <div className="p-6 sm:p-8">
              <h1 className="text-2xl font-bold mb-6">Update Profile</h1>
              
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    disabled
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">
                    Email cannot be changed
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">New Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Leave blank to keep current password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={!password}
                  />
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </Button>
                  
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
