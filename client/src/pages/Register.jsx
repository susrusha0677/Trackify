import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Sparkles, ArrowRight } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await registerUser(data);
      navigate('/dashboard');
      toast.success('Account created successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to register');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex selection:bg-primary/30">
      {/* Left side - Visual */}
      <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden gradient-mesh p-12">
        <Link to="/" className="flex items-center gap-2.5 relative z-10 w-fit">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">Trackify</span>
        </Link>
        
        <div className="mt-auto relative z-10 max-w-md">
          <h2 className="text-4xl font-display font-bold mb-6 leading-tight">Start tracking smarter today.</h2>
          <p className="text-slate-300 text-lg">Join job seekers who land roles faster.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 bg-bg">
        <Link to="/" className="lg:hidden flex items-center gap-2.5 absolute top-6 left-6">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">Trackify</span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm glass p-8 rounded-2xl">
          <h1 className="text-2xl font-display font-bold mb-2">Create account</h1>
          <p className="text-slate-400 text-sm mb-8">Sign up to get started.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Full Name"
              {...register('name')}
              error={errors.name?.message}
            />
            <Input
              label="Email"
              type="email"
              {...register('email')}
              error={errors.email?.message}
            />
            <Input
              label="Password"
              type="password"
              {...register('password')}
              error={errors.password?.message}
            />
            
            <Button type="submit" className="w-full" size="lg" loading={isLoading}>
              Sign up <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-light hover:text-primary transition-colors font-medium">
              Log in
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
