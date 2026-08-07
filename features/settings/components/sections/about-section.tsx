"use client";

import { ABOUT_INFO } from "@/features/settings/data/defaults";
import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";

interface SectionProps {
  hidden?: boolean;
}

export function AboutSettingsSection({ hidden }: SectionProps) {
  return (
    <SettingsSection
      id="about"
      title="About"
      description="Build metadata and acknowledgements for this education platform."
      hidden={hidden}
    >
      <SettingsCard title="Application" description="Professional Crypto Futures Trading Playbook.">
        <dl className="grid gap-3 px-1 py-2 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Version</dt>
            <dd className="font-mono text-sm">{ABOUT_INFO.version}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Build number</dt>
            <dd className="font-mono text-sm">{ABOUT_INFO.buildNumber}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Release channel</dt>
            <dd className="text-sm capitalize">{ABOUT_INFO.releaseChannel}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">License</dt>
            <dd className="text-sm">{ABOUT_INFO.license}</dd>
          </div>
        </dl>
      </SettingsCard>

      <SettingsCard title="Open source acknowledgements">
        <ul className="space-y-2 px-1 py-1 text-sm text-muted-foreground">
          <li>Next.js — App Router foundation</li>
          <li>Radix UI / shadcn — accessible primitives</li>
          <li>Motion — animation system</li>
          <li>Zustand — client preference persistence</li>
          <li>Zod — runtime validation at settings boundaries</li>
          <li>Lucide — iconography</li>
        </ul>
      </SettingsCard>
    </SettingsSection>
  );
}
