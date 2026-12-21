"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { MainNav } from "@/components/layout/MainNav";
import { ProfileProvider } from "@/components/profile/ProfileProvider";
import { StudyProgressSync } from "@/components/profile/StudyProgressSync";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <I18nProvider>
      <ProfileProvider>
        <StudyProgressSync />
        <MainNav />
        {children}
      </ProfileProvider>
    </I18nProvider>
  );
}
