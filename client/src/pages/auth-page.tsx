import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { GraduationCap, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function AuthPage() {
  const { login, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const usernameRef = useRef<HTMLInputElement>(null);
  
  const [loginRole, setLoginRole] = useState<"student" | "teacher" | "admin">("student");
  const [loginUser, setLoginUser] = useState("demo");
  const [loginPass, setLoginPass] = useState("demo");

  const [signupRole, setSignupRole] = useState<"student" | "teacher" | "admin">("student");
  const [signupName, setSignupName] = useState("");
  const [signupUser, setSignupUser] = useState("");
  const [signupPass, setSignupPass] = useState("");

  const [autoLoginCountdown, setAutoLoginCountdown] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    }
    // Auto-focus username field
    usernameRef.current?.focus();
  }, [isAuthenticated, setLocation]);

  // Auto-login countdown effect
  useEffect(() => {
    if (autoLoginCountdown > 0) {
      const timer = setTimeout(() => setAutoLoginCountdown(autoLoginCountdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (autoLoginCountdown === 0 && loginUser === "demo" && loginPass === "demo") {
      // Auto-login when countdown reaches 0
      if (autoLoginCountdown === 0 && autoLoginCountdown !== null) {
        // Do nothing - user cancels auto-login
      }
    }
  }, [autoLoginCountdown, loginUser, loginPass]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUser || !loginPass) {
      toast({ title: "Error", description: "Please enter username and password", variant: "destructive" });
      return;
    }
    const nameToUse = loginUser === "demo" ? "Demo User" : loginUser;
    login(loginUser, nameToUse, loginRole);
    toast({ title: "Welcome back!", description: "Successfully logged in." });
  };

  const quickLogin = (role: "student" | "teacher" | "admin") => {
    setLoginRole(role);
    setLoginUser("demo");
    setLoginPass("demo");
    setTimeout(() => {
      const nameToUse = "Demo User";
      login("demo", nameToUse, role);
      toast({ title: "Welcome back!", description: `Quick logged in as ${role}` });
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin(e as any);
    }
    if (e.key === "s" && e.ctrlKey) {
      e.preventDefault();
      quickLogin("student");
    }
    if (e.key === "t" && e.ctrlKey) {
      e.preventDefault();
      quickLogin("teacher");
    }
    if (e.key === "a" && e.ctrlKey) {
      e.preventDefault();
      quickLogin("admin");
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName || !signupUser || !signupPass) {
      toast({ title: "Error", description: "All fields are required", variant: "destructive" });
      return;
    }
    login(signupUser, signupName, signupRole);
    toast({ title: "Account Created", description: `Welcome to UniPortal, ${signupName}!` });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-slate-50 to-blue-50 p-4 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-300/25 blur-3xl pointer-events-none"
        animate={{
          y: [0, 40, -40, 0],
          x: [0, -30, 30, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-300/25 blur-3xl pointer-events-none"
        animate={{
          y: [0, -40, 40, 0],
          x: [0, 30, -30, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-300/20 blur-3xl pointer-events-none"
        animate={{
          y: [0, 50, -50, 0],
          opacity: [0.5, 0.8, 0.3, 0.5],
        }}
        transition={{ duration: 15, repeat: Infinity, delay: 2 }}
      />

      <motion.div className="w-full max-w-md relative z-10">
        <motion.div
          className="flex flex-col items-center mb-8 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            className="h-16 w-16 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-2xl shadow-primary/30"
            animate={{
              y: [0, -10, 0],
              boxShadow: [
                "0 20px 25px -5px rgba(59, 130, 246, 0.3)",
                "0 25px 50px -12px rgba(59, 130, 246, 0.4)",
                "0 20px 25px -5px rgba(59, 130, 246, 0.3)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </motion.div>
          </motion.div>
          <motion.h1
            className="text-4xl font-display font-bold tracking-tight text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            UniPortal
          </motion.h1>
          <motion.p
            className="text-muted-foreground mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Complete University Management System
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

          <TabsContent value="login">
            <Card className="border-none shadow-2xl shadow-black/5 backdrop-blur-sm bg-white/95">
              <CardHeader>
                <CardTitle>Welcome back</CardTitle>
                <CardDescription>Enter your credentials to access your portal.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4" onKeyDown={handleKeyDown}>
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Login as</Label>
                    <RadioGroup value={loginRole} onValueChange={(v) => setLoginRole(v as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="login-student" />
                        <Label htmlFor="login-student" className="font-normal cursor-pointer">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="teacher" id="login-teacher" />
                        <Label htmlFor="login-teacher" className="font-normal cursor-pointer">Teacher</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="login-admin" />
                        <Label htmlFor="login-admin" className="font-normal cursor-pointer">Administrator</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <motion.div className="space-y-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <Label htmlFor="username">Username</Label>
                    <Input 
                      ref={usernameRef}
                      id="username" 
                      placeholder="e.g. demo" 
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      data-testid="input-username"
                      className="border-2 border-transparent hover:border-blue-300 focus:border-blue-500 transition-all"
                    />
                  </motion.div>
                  <motion.div className="space-y-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••" 
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      data-testid="input-password"
                      className="border-2 border-transparent hover:border-blue-300 focus:border-blue-500 transition-all"
                    />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-3">
                    <Button type="submit" className="w-full font-semibold" data-testid="button-signin">Sign In</Button>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => quickLogin("student")}
                        className="text-xs border-blue-300 hover:bg-blue-50"
                        data-testid="button-quick-student"
                      >
                        <Zap className="h-3 w-3 mr-1" />
                        Student
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => quickLogin("teacher")}
                        className="text-xs border-purple-300 hover:bg-purple-50"
                        data-testid="button-quick-teacher"
                      >
                        <Zap className="h-3 w-3 mr-1" />
                        Teacher
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => quickLogin("admin")}
                        className="text-xs border-orange-300 hover:bg-orange-50"
                        data-testid="button-quick-admin"
                      >
                        <Zap className="h-3 w-3 mr-1" />
                        Admin
                      </Button>
                    </div>
                  </motion.div>
                </form>
              </CardContent>
              <CardFooter className="flex flex-col gap-2 border-t p-4 bg-muted/20">
                <p className="text-xs text-muted-foreground text-center">Demo credentials: demo / demo (any role)</p>
                <p className="text-xs text-cyan-600 font-semibold text-center">⚡ Keyboard Shortcuts:</p>
                <p className="text-xs text-muted-foreground text-center">Ctrl+S (Student) • Ctrl+T (Teacher) • Ctrl+A (Admin)</p>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            <Card className="border-none shadow-2xl shadow-black/5 backdrop-blur-sm bg-white/95">
              <CardHeader>
                <CardTitle>Create an account</CardTitle>
                <CardDescription>Start your journey with UniPortal today.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Register as</Label>
                    <RadioGroup value={signupRole} onValueChange={(v) => setSignupRole(v as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="signup-student" />
                        <Label htmlFor="signup-student" className="font-normal cursor-pointer">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="teacher" id="signup-teacher" />
                        <Label htmlFor="signup-teacher" className="font-normal cursor-pointer">Teacher</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="signup-admin" />
                        <Label htmlFor="signup-admin" className="font-normal cursor-pointer">Administrator</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullname">Full Name</Label>
                    <Input 
                      id="fullname" 
                      placeholder="John Doe" 
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      data-testid="input-fullname"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-username">Username</Label>
                    <Input 
                      id="new-username" 
                      placeholder="jdoe" 
                      value={signupUser}
                      onChange={(e) => setSignupUser(e.target.value)}
                      data-testid="input-signup-username"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Password</Label>
                    <Input 
                      id="new-password" 
                      type="password" 
                      value={signupPass}
                      onChange={(e) => setSignupPass(e.target.value)}
                      data-testid="input-signup-password"
                    />
                  </div>
                  <Button type="submit" className="w-full font-semibold" data-testid="button-signup">Create Account</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </div>
  );
}
