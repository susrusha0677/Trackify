import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import { getInitials, formatDate } from '../utils/helpers';
import { LogOut, User, Mail, Bell, Settings } from 'lucide-react';
import Button from '../components/ui/Button';

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">Profile & Settings</h1>
        <p className="text-slate-400">Manage your account preferences.</p>
      </div>

      <Card hover={false} className="p-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-primary/20 border-4 border-surface flex items-center justify-center text-3xl font-display font-bold text-primary-light">
            {getInitials(user?.name)}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-display font-bold text-white mb-1">{user?.name}</h2>
            <p className="text-slate-400 flex items-center justify-center sm:justify-start gap-2">
              <Mail className="w-4 h-4" /> {user?.email}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Member since {formatDate(user?.createdAt, 'MMMM yyyy')}
            </p>
          </div>
        </div>

        <div className="grid gap-6 py-8 border-y border-surface-border">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-surface-raised rounded-lg">
                <Bell className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <h3 className="font-medium text-white">Deadline Reminders</h3>
                <p className="text-sm text-slate-400">Receive email alerts 3 days before a deadline.</p>
              </div>
            </div>
            {/* Simple toggle UI (visual only for now) */}
            <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${user?.notifications?.deadlines ? 'bg-primary' : 'bg-surface-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${user?.notifications?.deadlines ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <Button variant="danger" icon={LogOut} onClick={logout}>
            Sign Out
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
