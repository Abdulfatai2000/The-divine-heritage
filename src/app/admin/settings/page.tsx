import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata = {
  title: 'Platform Settings',
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">System & Store Settings</h1>
        <p className="text-xs text-muted-foreground mt-1">Configure platform identity, currency, and integrations.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Store Identity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Platform Title" defaultValue={SITE_CONFIG.name} />
            <Input label="Tagline" defaultValue={SITE_CONFIG.tagline} />
            <Input label="Operating Currency" defaultValue={SITE_CONFIG.currency} disabled />
            <Button>Save Configuration</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
