'use client';

import React, { useState, useEffect } from 'react';
import { Clock, Sparkles } from 'lucide-react';

interface EventCountdownProps {
  targetDate: string;
  label?: string;
  className?: string;
  onConcludedLabel?: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isConcluded: boolean;
}

export function EventCountdown({
  targetDate,
  label = 'Cohort Intake Commences In',
  className = '',
  onConcludedLabel = 'Intake Active / In Session',
}: EventCountdownProps) {
  const [mounted, setMounted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isConcluded: false,
  });

  useEffect(() => {
    setMounted(true);

    function calculateTime() {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isConcluded: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeRemaining({
        days,
        hours,
        minutes,
        seconds,
        isConcluded: false,
      });
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  // SSR skeleton placeholder to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className={`rounded-lg border border-gold/30 bg-secondary/30 p-4 ${className}`}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
          <Clock className="h-3.5 w-3.5" />
          <span>{label}</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {['Days', 'Hours', 'Mins', 'Secs'].map((unit) => (
            <div key={unit} className="rounded bg-background/80 p-2.5 border border-border/60">
              <span className="font-serif text-2xl font-bold text-primary">--</span>
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
                {unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (timeRemaining.isConcluded) {
    return (
      <div className={`rounded-lg border border-gold/50 bg-gold/10 p-4 text-center ${className}`}>
        <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
          <Sparkles className="h-4 w-4" />
          <span>{onConcludedLabel}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Registration is live. Contact the Secretariat directly on WhatsApp for session access.
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-lg border border-gold/40 bg-card/90 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-brand text-gold">
          <Clock className="h-3.5 w-3.5 text-gold animate-pulse" />
          <span>{label}</span>
        </div>
        <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
          Intake Open
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
        <TimeUnit value={timeRemaining.days} label="Days" />
        <TimeUnit value={timeRemaining.hours} label="Hours" />
        <TimeUnit value={timeRemaining.minutes} label="Minutes" />
        <TimeUnit value={timeRemaining.seconds} label="Seconds" highlight />
      </div>
    </div>
  );
}

function TimeUnit({
  value,
  label,
  highlight = false,
}: {
  value: number;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-md border border-border/80 bg-background/90 p-2.5 shadow-sm">
      <span
        className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight transition-all ${
          highlight ? 'text-gold' : 'text-primary'
        }`}
      >
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
        {label}
      </span>
    </div>
  );
}

