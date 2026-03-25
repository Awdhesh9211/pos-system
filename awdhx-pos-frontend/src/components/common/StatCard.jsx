import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, subtitle, trend, trendValue, icon: Icon, className }) => {
  const isPositive = trend === 'up';
  return (
    <div className={cn('bg-card border border-border rounded-xl p-5 flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {Icon && (
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon size={18} className="text-primary" />
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {trendValue !== undefined && (
        <div className={cn('flex items-center gap-1 text-xs font-medium', isPositive ? 'text-green-600' : 'text-red-500')}>
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{trendValue}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
