import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { CheckCircle, Save } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [appName, setAppName] = useState('Acme Operations Portal');
  const [supportEmail, setSupportEmail] = useState('platform-ops@acme.corp');
  const [twoFactorEnforced, setTwoFactorEnforced] = useState(true);
  const [sessionTimeoutMinutes, setSessionTimeoutMinutes] = useState('30');
  const [webhookUrl, setWebhookUrl] = useState('https://events.acme.corp/webhooks/security');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <Protected
      permission="settings:view"
      fallback={
        <AccessDeniedState
          title="System Settings Restricted"
          message="Configuring platform parameters requires Manager or SuperAdmin privileges."
          requiredRole="settings:view"
        />
      }
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            System & Security Settings
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tune session timeouts, security enforcement, webhooks, and identity parameters.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-medium text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            <span>Settings saved successfully and propagated to platform nodes.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <Card
            title="General Platform Configuration"
            subtitle="Public-facing titles and primary notifications inbox"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Application Name"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
              />
              <Input
                label="Platform Support Email"
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
              />
            </div>
          </Card>

          <Card
            title="Authentication & Security Governance"
            subtitle="Identity provider restrictions and timeout thresholds"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                    Enforce Multi-Factor Authentication (MFA)
                  </h4>
                  <p className="text-2xs text-slate-500 dark:text-slate-400">
                    Mandatory TOTP or hardware security key for all accounts with Manager role and above.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactorEnforced}
                  onChange={(e) => setTwoFactorEnforced(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </div>

              <div className="max-w-xs">
                <Input
                  label="Session Idle Timeout (Minutes)"
                  type="number"
                  value={sessionTimeoutMinutes}
                  onChange={(e) => setSessionTimeoutMinutes(e.target.value)}
                />
              </div>
            </div>
          </Card>

          <Card
            title="Security Audit Webhook"
            subtitle="Send real-time SIEM alerts and authentication logs to third-party receivers"
          >
            <div className="space-y-4">
              <Input
                label="SIEM Webhook URL"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </Card>

          <div className="flex justify-end">
            <Protected
              permission="settings:edit"
              fallback={
                <p className="text-xs text-amber-600 font-medium">
                  Read-only view: You require SuperAdmin privileges to save modifications.
                </p>
              }
            >
              <Button type="submit" variant="primary" icon={<Save className="h-4 w-4" />}>
                Save System Configurations
              </Button>
            </Protected>
          </div>
        </form>
      </div>
    </Protected>
  );
};
