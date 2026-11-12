import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export const metadata = {
  title: 'Administrator Access',
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center">
          <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
            Internal Authorization
          </span>
          <CardTitle className="mt-1 text-2xl">Executive Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Administrator Email" type="email" placeholder="admin@thedivineheritage.com" required />
            <Input label="Access Key" type="password" placeholder="••••••••••••" required />
            <div className="flex items-center justify-between text-xs">
              <Link href="/admin/forgot-password" className="text-primary hover:underline">
                Forgot credentials?
              </Link>
            </div>
            <Button type="submit" className="w-full">
              Authenticate
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
