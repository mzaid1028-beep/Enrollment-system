import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { GraduationCap } from "lucide-react";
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
  
  const [loginRole, setLoginRole] = useState<"student" | "teacher">("student");
  const [loginUser, setLoginUser] = useState("demo");
  const [loginPass, setLoginPass] = useState("demo");

  const [signupRole, setSignupRole] = useState<"student" | "teacher">("student");
  const [signupName, setSignupName] = useState("");
  const [signupUser, setSignupUser] = useState("");
  const [signupPass, setSignupPass] = useState("");

  if (isAuthenticated) {
    setLocation("/dashboard");
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUser || !loginPass) {
      toast({ title: "Error", description: "Please enter username and password", variant: "destructive" });
      return;
    }
    const nameToUse = loginUser === "demo" ? "Demo Student" : loginUser;
    login(loginUser, nameToUse, loginRole);
    toast({ title: "Welcome back!", description: "Successfully logged in." });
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
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/5 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-primary/20">
            <GraduationCap className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">UniPortal</h1>
          <p className="text-muted-foreground mt-2">Manage your academic journey with ease.</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="border-none shadow-2xl shadow-black/5">
              <CardHeader>
                <CardTitle>Welcome back</CardTitle>
                <CardDescription>Enter your credentials to access your portal.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Login as</Label>
                    <RadioGroup value={loginRole} onValueChange={(v) => setLoginRole(v as "student" | "teacher")}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="login-student" />
                        <Label htmlFor="login-student" className="font-normal cursor-pointer">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="teacher" id="login-teacher" />
                        <Label htmlFor="login-teacher" className="font-normal cursor-pointer">Teacher</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input 
                      id="username" 
                      placeholder="e.g. demo" 
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      data-testid="input-username"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••" 
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      data-testid="input-password"
                    />
                  </div>
                  <Button type="submit" className="w-full font-semibold" data-testid="button-signin">Sign In</Button>
                </form>
              </CardContent>
              <CardFooter className="flex justify-center border-t p-4 bg-muted/20">
                <p className="text-xs text-muted-foreground">Demo credentials: demo / demo (either role)</p>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            <Card className="border-none shadow-2xl shadow-black/5">
              <CardHeader>
                <CardTitle>Create an account</CardTitle>
                <CardDescription>Start your journey with UniPortal today.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Register as</Label>
                    <RadioGroup value={signupRole} onValueChange={(v) => setSignupRole(v as "student" | "teacher")}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="signup-student" />
                        <Label htmlFor="signup-student" className="font-normal cursor-pointer">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="teacher" id="signup-teacher" />
                        <Label htmlFor="signup-teacher" className="font-normal cursor-pointer">Teacher</Label>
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
      </div>
    </div>
  );
}
