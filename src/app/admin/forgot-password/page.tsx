import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export const metadata = {
  title: 'Password Recovery',
};

export default function AdminForgotPasswordPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Reset Administrator Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Administrator Email" type="email" placeholder="admin@thedivineheritage.com" required />
            <Button type="submit" className="w-full">
              Transmit Reset Instructions
            </Button>
            <div className="text-center text-xs">
              <Link href="/admin/login" className="text-muted-foreground hover:text-foreground">
                &larr; Return to Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
