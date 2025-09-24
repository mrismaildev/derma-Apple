import React, { useState, useEffect } from 'react';

const Countdown = () => {
  // Target Date (এখানে আপনি নিজের অফার শেষ হওয়ার তারিখ বসাবেন)
  const targetDate = new Date('2025-12-31T23:59:59').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4">
      <div className="w-20 h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow">
        <span className="text-xl font-bold">{timeLeft.hours}</span>
        <span className="text-sm">Hours</span>
      </div>
      <div className="w-20 h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow">
        <span className="text-xl font-bold">{timeLeft.days}</span>
        <span className="text-sm">Days</span>
      </div>
      <div className="w-20 h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow">
        <span className="text-xl font-bold">{timeLeft.minutes}</span>
        <span className="text-sm">Minutes</span>
      </div>
      <div className="w-20 h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow">
        <span className="text-xl font-bold">{timeLeft.seconds}</span>
        <span className="text-sm">Seconds</span>
      </div>
    </div>
  );
};

export default Countdown;
