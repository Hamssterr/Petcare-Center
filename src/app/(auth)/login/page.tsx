"use client";

import { GuestGuard } from "@/components/protect-route/guest-guard";
import { LoginForm } from "./_components/login-form";

export default function LoginPage() {
  return (
    <GuestGuard>
      <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <a
            href="#"
            className="flex items-center gap-2 self-center font-medium">
            Chào mừng bạn đến với THẾ GIỚI ĐỘNG VẬT
          </a>
          <LoginForm />
        </div>
      </div>
    </GuestGuard>
  );
}
