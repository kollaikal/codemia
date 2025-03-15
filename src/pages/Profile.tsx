
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Phone, Lock, LogOut, Save } from "lucide-react";
import { DarkModeProps } from "@/types/common";
import { isLoggedIn } from "@/lib/utils";
import AuthGuard from "@/components/AuthGuard";

const profileSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const Profile = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: "",
      email: "",
      phone: "",
      bio: "",
    },
  });

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem("codemia_user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        form.reset({
          username: userData.name || "",
          email: userData.email || "",
          phone: userData.phone || "",
          bio: userData.bio || "",
        });
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, [form]);

  const handleLogout = () => {
    // Remove user data from localStorage
    localStorage.removeItem("codemia_user");
    
    // Show toast notification
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account.",
    });
    
    // Redirect to home page
    navigate("/");
  };

  const onSubmit = (values: ProfileFormValues) => {
    setIsLoading(true);
    
    // Simulate API call with a delay
    setTimeout(() => {
      try {
        // Get existing user data
        const storedUser = localStorage.getItem("codemia_user");
        let userData = storedUser ? JSON.parse(storedUser) : {};
        
        // Update with new values
        userData = {
          ...userData,
          name: values.username,
          email: values.email,
          phone: values.phone,
          bio: values.bio,
        };
        
        // Save back to localStorage
        localStorage.setItem("codemia_user", JSON.stringify(userData));
        
        // Show success toast
        toast({
          title: "Profile updated",
          description: "Your profile information has been updated successfully.",
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error updating profile",
          description: "There was a problem updating your profile. Please try again.",
        });
      } finally {
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Profile Settings</h1>
                <Button
                  variant="destructive"
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Log Out
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-lg overflow-hidden">
                    <div className="p-6 flex flex-col items-center">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <User size={32} className="text-primary" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-medium">{form.watch("username") || "User"}</h3>
                        <p className="text-sm text-muted-foreground">{form.watch("email") || "user@example.com"}</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-border">
                      <button
                        className={`w-full p-3 text-left transition-colors ${
                          activeTab === "profile"
                            ? "bg-secondary font-medium"
                            : "hover:bg-secondary/50"
                        }`}
                        onClick={() => setActiveTab("profile")}
                      >
                        <div className="flex items-center gap-2">
                          <User size={16} />
                          <span>Profile Information</span>
                        </div>
                      </button>
                      
                      <button
                        className={`w-full p-3 text-left transition-colors ${
                          activeTab === "security"
                            ? "bg-secondary font-medium"
                            : "hover:bg-secondary/50"
                        }`}
                        onClick={() => setActiveTab("security")}
                      >
                        <div className="flex items-center gap-2">
                          <Lock size={16} />
                          <span>Security</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-3">
                  {activeTab === "profile" ? (
                    <div className="bg-card border border-border rounded-lg p-6">
                      <h2 className="text-xl font-semibold mb-6">Your Profile Information</h2>
                      
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">
                                      <User size={16} />
                                    </span>
                                    <Input
                                      placeholder="Your username"
                                      className="pl-10"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">
                                      <Mail size={16} />
                                    </span>
                                    <Input
                                      type="email"
                                      placeholder="your.email@example.com"
                                      className="pl-10"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">
                                      <Phone size={16} />
                                    </span>
                                    <Input
                                      placeholder="+1 (123) 456-7890"
                                      className="pl-10"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Bio</FormLabel>
                                <FormControl>
                                  <textarea
                                    className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Tell us a bit about yourself..."
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <Button
                            type="submit"
                            className="flex items-center gap-2"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              "Saving..."
                            ) : (
                              <>
                                <Save size={16} />
                                Save Changes
                              </>
                            )}
                          </Button>
                        </form>
                      </Form>
                    </div>
                  ) : (
                    <div className="bg-card border border-border rounded-lg p-6">
                      <h2 className="text-xl font-semibold mb-6">Security Settings</h2>
                      
                      <div className="space-y-6">
                        <div>
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input
                            id="current-password"
                            type="password"
                            placeholder="••••••••"
                            className="mt-1"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="new-password">New Password</Label>
                          <Input
                            id="new-password"
                            type="password"
                            placeholder="••••••••"
                            className="mt-1"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Password must be at least 8 characters long and include a number.
                          </p>
                        </div>
                        
                        <div>
                          <Label htmlFor="confirm-password">Confirm New Password</Label>
                          <Input
                            id="confirm-password"
                            type="password"
                            placeholder="••••••••"
                            className="mt-1"
                          />
                        </div>
                        
                        <Button>Update Password</Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Profile;
