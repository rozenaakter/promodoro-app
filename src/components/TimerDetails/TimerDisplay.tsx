
import { usePromodoroStore } from '@/Store/PromodosStore';
import React from 'react';

const TimerDisplay = () => {

  const {timeLeft, currentSession} = usePromodoroStore();
  const minutes = React.useMemo(() => Math.floor(timeLeft / 60), [timeLeft]);
  const seconds = React.useMemo(() =>timeLeft % 60, [timeLeft]);

  const sessionLabel = {
    work: 'Work Session',
    shortBreak: 'Short Break',
    longBreak: 'Long Break'
  }

  const sessionColors = {
    work:'text-red-500',
    shortBreak: 'text-green-500',
    longBreak: "text-blue-500"
  }


  return (
    <div className='text-center space-y-4'>
      <h2 className= {`text-2xl font-semibold ${sessionColors[currentSession]}`}>{sessionLabel[currentSession]}</h2>

      <div className="text-8xl font-mono font-bold text-foreground">
        {String(minutes).padStart(2,'0')} : {String(seconds).padStart(2, "0")}
      </div>
    </div>
  );
};

export default TimerDisplay;