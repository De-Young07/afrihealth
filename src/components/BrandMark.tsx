import React from "react";

export function BrandMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img
      src="/brand/logo-icon.png"
      alt="AfriHealth Watch emblem"
      className={`${className} rounded-xl object-cover shadow-sm ring-1 ring-emerald-900/15`}
    />
  );
}

export function BrandLockup({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <img
      src="/brand/logo-lockup.png"
      alt="AfriHealth Watch"
      className={`${className} rounded-xl object-contain`}
    />
  );
}
