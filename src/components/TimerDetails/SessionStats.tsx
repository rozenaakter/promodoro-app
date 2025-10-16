import { usePromodoroStore } from '@/Store/PromodosStore'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const SessionStats = () => {

  const {sessionCount, currentSession,bgColor} = usePromodoroStore();

  // const bgColor = currentSession === "work" ? "bg-red-200" : currentSession === "shortBreak" ? "bg-green-200" :  "bg-blur-200" ;

  return (
    <div >
      <Card className={bgColor()} >
        <CardHeader>
          <CardTitle className='text-center text-2xl font-bold'>Session Stats</CardTitle>
        </CardHeader>

        <CardContent>
          <div>
            <span className='text-xl font-semibold'>Completed Session : </span>
            <span className='text-xl font-semibold'>{sessionCount}</span>
          </div>

          <div>
            <span className='text-xl font-semibold'>Current : </span>
            <span className='text-xl font-semibold'>{
              currentSession === 'shortBreak' ? "Short Break" : currentSession === "longBreak" ? 'Long Break':'work'
              }</span>
          </div>

          <div>
            <span className='text-xl font-semibold'>Next long Break : </span>
            <span className='text-xl font-semibold'>{4 - (sessionCount % 4)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SessionStats;