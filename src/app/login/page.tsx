
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ShieldCheck, MapPin, Loader2 } from 'lucide-react';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Fix hydration issues by only rendering interactive content after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Redirect if already logged in
  useEffect(() => {
    if (mounted && user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, mounted]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignUp) {
        // Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;

        // Create admin record in Firestore (DBAC) - Non-blocking update
        const adminRef = doc(db, 'admins', newUser.uid);
        setDocumentNonBlocking(adminRef, {
          id: newUser.uid,
          username: email.split('@')[0], // Simple username generation
          email: email,
          createdAt: new Date().toISOString()
        }, { merge: true });

        toast({
          title: "Admin account created",
          description: "You have been successfully registered as an administrator.",
        });
      } else {
        // Sign in existing user
        await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: "Welcome back",
          description: "Login successful.",
        });
      }
      // Redirection logic in useEffect will handle movement to /dashboard
    } catch (error: any) {
      // Avoid console.error to prevent dev environment overlays for handled errors
      let errorMessage = "Failed to process request. Please check your credentials.";
      
      // Mapping Firebase Auth errors to user-friendly messages
      if (error.code === 'auth/invalid-credential') {
        errorMessage = "Invalid email or password. If you don't have an account, please sign up.";
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already registered. Please log in instead.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "Password should be at least 6 characters.";
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = "No administrator found with this email.";
      }

      toast({
        variant: "destructive",
        title: isSignUp ? "Registration Failed" : "Authentication Error",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-secondary rounded-full blur-[100px]" />
      </div>

      <Card className="w-full max-w-md shadow-2xl border-none">
        <CardHeader className="space-y-1 text-center pb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary rounded-xl shadow-lg shadow-primary/20">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-primary">LandSecure GIS</CardTitle>
          <CardDescription className="text-muted-foreground">
            {isSignUp ? 'New Administrator Registration' : 'Government Land Records Management'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@government.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                suppressHydrationWarning
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                suppressHydrationWarning
              />
            </div>
            <Button className="w-full h-11 text-base font-semibold" type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {isSignUp ? 'Creating Account...' : 'Authenticating...'}
                </>
              ) : (
                isSignUp ? 'Register as Admin' : 'Access System'
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-center border-t pt-6 text-sm text-muted-foreground">
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-primary font-medium hover:underline mb-4"
          >
            {isSignUp ? 'Already have an account? Log in' : 'New Admin? Create account here'}
          </button>
          <p>© 2024 Digital Land Authority</p>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            <span>GIS Integrated Monitoring</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
