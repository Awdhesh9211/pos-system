import { cn } from '@/lib/utils';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/20 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-3 shadow-lg shadow-primary/30">
            <span className="text-primary-foreground font-bold text-2xl">P</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Awdhx POS</h1>
          <p className="text-muted-foreground text-sm mt-1">Point of Sale System</p>
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
