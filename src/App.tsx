
import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import TimerDisplay from './components/TimerDetails/TimerDisplay';
import TimerControler from './components/TimerDetails/TimerControler';
import SessionStats from './components/TimerDetails/SessionStats';
import { usePromodoroStore } from './Store/PromodosStore';

const App = () => {

  const {tick, isRunning,bgColor} = usePromodoroStore();

  //Timer Effect

  useEffect(() =>{
    if(!isRunning)
      return;

    const interval = setInterval(() =>{
      tick()
    },1000)
    return () => clearInterval(interval)
  },[isRunning,tick])

  // bg colour with session

  // const bgColor = currentSession === "work" ? "bg-red-100" : currentSession === "shortBreak" ?"bg-green-100" : "bg-blue-100"

  return (
    <div className={`min-h-screen justify-center items-center p-4 `}>
      <div className='w-full mx-auto max-w-2xl space-y-8'>
        <div className='text-center'>
          <h2 className='text-4xl font-bold text-foreground mb-2'>Promodoro Timer</h2>
          <p className='text-muted-foreground'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus, voluptates?</p>
        </div>

        {/* card section */}

        <Card className= {bgColor()}>
          <CardHeader>
            <CardTitle className='text-3xl text-center font-bold underline'>Timer</CardTitle>
          </CardHeader>

          <CardContent >
            <TimerDisplay/>
            <TimerControler/>
          </CardContent>
        </Card>

        <div>
          <SessionStats/>
        </div>
      </div>
      
    </div>
  );
};

export default App;