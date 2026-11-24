'use client';

import React, { useState, useEffect } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EventCountdownProps {
  targetDate: string; // ISO 8601 date string
  label?: string;
  onConcludedLabel?: string;
  className?: string;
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
  label = 'Next Cohort Intake',
  onConcludedLabel = 'Cohort in Session / Registration Live',
  className = '',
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

    const calculateTime = () => {
      const targetTime = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = targetTime - now;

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
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  // SSR skeleton placeholder to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className={cn('rounded-xl border border-[#0093b1]/30 bg-secondary/30 p-4 font-sans', className)}>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00586a] dark:text-[#99d4e0]">
          <Clock className="h-4 w-4" strokeWidth={1.5} />
          <span>{label}</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {['Days', 'Hours', 'Mins', 'Secs'].map((unit) => (
            <div key={unit} className="rounded-lg bg-background/80 p-2.5 border border-border/60">
              <span className="font-serif text-2xl font-bold text-primary lining-nums tabular-nums">--</span>
              <span className="block text-xs uppercase tracking-wider text-muted-foreground mt-0.5">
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
      <div className={cn('rounded-xl border border-[#0093b1]/50 bg-[#0093b1]/10 p-4 text-center font-sans', className)}>
        <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#00586a] dark:text-[#99d4e0]">
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
          <span>{onConcludedLabel}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Registration is live. Contact the Secretariat directly on WhatsApp for session access.
        </p>
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl border border-[#0093b1]/40 bg-card p-4 shadow-subtle font-sans', className)}>
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00586a] dark:text-[#99d4e0]">
          <Clock className="h-4 w-4 text-[#0093b1]" strokeWidth={1.5} />
          <span>{label}</span>
        </div>
        <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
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
    <div className="flex flex-col rounded border border-border/80 bg-background/90 p-2.5 shadow-subtle">
      <span
        className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight lining-nums tabular-nums transition-all ${
          highlight ? 'text-brass' : 'text-primary'
        }`}
      >
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
        {label}
      </span>
    </div>
  );
}
