import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-background">
      <p className="text-8xl font-black text-primary/20 mb-2">404</p>
      <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
      <p className="text-muted-foreground mb-6 max-w-xs">
        The page you are looking for doesn't exist or you don't have access to it.
      </p>
      <Link to={ROUTES.LOGIN}>
        <Button className="gap-2"><Home size={16} /> Go Home</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
