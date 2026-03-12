"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ShieldCheck, MapPin, Loader2 } from 'lucide-react';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';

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

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, mounted]);

  // Handle the creation of the admin document after a successful sign-up
  useEffect(() => {
    if (mounted && user && isSignUp) {
      const adminRef = doc(db, 'admins', user.uid);
      setDocumentNonBlocking(adminRef, {
        id: user.uid,
        username: email.split('@')[0] || user.email?.split('@')[0] || 'admin',
        email: user.email || email,
        createdAt: new Date().toISOString()
      }, { merge: true });
    }
  }, [user, mounted, isSignUp, db, email]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Using non-blocking login functions to avoid development environment overlays
    if (isSignUp) {
      initiateEmailSignUp(auth, email, password);
      toast({
        title: "Account creation initiated",
        description: "Checking credentials and creating admin profile...",
      });
    } else {
      initiateEmailSignIn(auth, email, password);
      toast({
        title: "Authentication initiated",
        description: "Attempting to sign in to the GIS system...",
      });
    }

    // Auth state changes are handled by the useUser hook and redirected by useEffect above.
    // We stop loading after a brief delay to allow the auth flow to start.
    setTimeout(() => setIsLoading(false), 2000);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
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
                  {isSignUp ? 'Processing...' : 'Authenticating...'}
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