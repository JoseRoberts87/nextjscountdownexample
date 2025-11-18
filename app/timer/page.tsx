'use client';

import { useTimer } from '../context/TimerContext';

export default function Timer() {
  const { time, isRunning, startStop, reset } = useTimer();

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-12">Countdown Timer</h1>

        <div className={`mb-12 p-8 rounded-2xl ${time === 0 ? 'bg-red-100 dark:bg-red-900' : 'bg-gray-100 dark:bg-gray-800'}`}>
          <div className={`text-7xl font-mono font-bold tracking-wider ${time === 0 ? 'text-red-600 dark:text-red-400' : ''}`}>
            {formatTime(time)}
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={startStop}
            disabled={time === 0 && !isRunning}
            className={`px-8 py-4 text-xl font-semibold rounded-lg transition-colors ${
              isRunning
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : time === 0
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>

          <button
            onClick={reset}
            className="px-8 py-4 text-xl font-semibold rounded-lg bg-gray-500 hover:bg-gray-600 text-white transition-colors"
          >
            Reset
          </button>
        </div>

        <div className="mt-8 text-gray-600 dark:text-gray-400">
          {time === 0 ? (
            <p className="text-red-600 dark:text-red-400 font-semibold text-xl">Time&apos;s up!</p>
          ) : (
            <p>Click Start to begin the countdown from 45 minutes</p>
          )}
        </div>
      </div>
    </main>
  );
}
