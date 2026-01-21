import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';

export const Countdown: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    // Target date: March 11, 2026 (from screenshot)
    const difference = +new Date('2026-03-11T15:30:00') - +new Date();
    
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-4 md:mx-8">
      <span className="text-5xl md:text-8xl font-display font-bold text-gray-200 tabular-nums tracking-tighter">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm font-bold text-brand-red uppercase tracking-[0.3em] mt-2 md:mt-4">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center items-center flex-wrap">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-4xl md:text-6xl text-gray-700 mb-8">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-4xl md:text-6xl text-gray-700 mb-8 hidden md:inline">:</span>
      <TimeUnit value={timeLeft.minutes} label="Mins" />
      <span className="text-4xl md:text-6xl text-gray-700 mb-8 hidden md:inline">:</span>
      <TimeUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
};