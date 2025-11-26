import axios from "axios";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // ✅ BACKEND CONNECTED LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      const data = res.data;

      if (!data.success) {
        toast.error(data.message);

        // ❗ User does NOT exist → Go to signup
        if (data.message.toLowerCase().includes("sign up")) {
          navigate("/signup");
        }
        return;
      }

      // ✅ Save user and continue
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userEmail", data.user.email);

      toast.success("Login successful!");
      navigate("/menu/pizza");   // Or "/home"
    } catch (err) {
      console.error(err);
      toast.error("Server error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80')] bg-cover bg-center flex items-center justify-center p-4 relative">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      <div className="w-full max-w-md relative z-10">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-white/80 hover:text-white mb-8 transition-colors hover:translate-x-[-4px] duration-300"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 animate-scale-in border border-white/20">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-bounce-in">🍔</div>
            <h1 className="text-3xl font-display font-bold mb-2 text-foreground tracking-tight">Welcome Back</h1>
            <p className="text-muted-foreground font-medium">
              Sign in to start ordering delicious food
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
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
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all duration-300"
              size="lg"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-primary hover:underline font-semibold"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

