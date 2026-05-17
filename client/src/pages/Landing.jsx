import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Layout, Search, Calendar, BarChart, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const features = [
  { icon: Bot, title: 'AI Resume Analysis', desc: 'Paste a job URL and get tailored resume tips instantly based on the JD.' },
  { icon: Layout, title: 'Visual Kanban Board', desc: 'Drag and drop applications across stages at a glance.' },
  { icon: Search, title: 'Auto-fetch Details', desc: 'Scrape job descriptions automatically from any URL.' },
  { icon: Calendar, title: 'Deadline Reminders', desc: 'Never miss an application deadline with email alerts.' },
  { icon: BarChart, title: 'Application Analytics', desc: 'See your success rates, response times, and trends.' },
  { icon: ShieldCheck, title: 'Secure & Private', desc: 'Your data, encrypted and never shared.' },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-bg selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-bg/50 backdrop-blur-md border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display font-bold text-xl text-white">Trackify</div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Log in</Link>
            <Link to="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden gradient-mesh flex items-center justify-center min-h-screen">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-block mb-6">
            <span className="glow-border px-4 py-1.5 rounded-full text-sm font-medium text-primary-light bg-primary/10">
              ✦ Powered by GPT-3.5
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl lg:text-7xl font-display font-extrabold tracking-tight mb-8">
            Track smarter. Land <span className="gradient-text">faster.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg lg:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            The AI-powered job tracker that tells you exactly how to improve your resume for every role. Stop guessing, start landing interviews.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto px-8">Get Started Free</Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto px-8">See how it works</Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Everything you need to succeed</h2>
            <p className="text-slate-400">Designed for modern job seekers.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="bg-surface">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">How it works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10" />
            
            {[
              { step: '1', title: 'Add a job', desc: 'Paste a URL and let our scraper auto-fill the details.' },
              { step: '2', title: 'Upload resume', desc: 'Upload your latest PDF resume.' },
              { step: '3', title: 'Get suggestions', desc: 'AI analyzes the gap and tells you what to change.' },
            ].map((s, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-surface border-2 border-primary mx-auto flex items-center justify-center text-2xl font-display font-bold text-primary-light shadow-[0_0_30px_rgba(99,102,241,0.2)] mb-6">
                  {s.step}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glow-border p-12 bg-surface/50 backdrop-blur-md">
            <h2 className="text-4xl font-display font-bold mb-6">Ready to land your dream job?</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">Join the smart job seekers tracking their applications with Trackify.</p>
            <Link to="/register">
              <Button size="lg" className="px-10">Start Tracking Free <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
