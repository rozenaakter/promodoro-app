
import { Button } from '../ui/button'
import { usePromodoroStore } from '@/Store/PromodosStore'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'

const TimerControler = () => {



  const {isRunning, startTimer, pauseTimer,resetTimer, switchSession} = usePromodoroStore()
  return (
    <div className='flex gap-6 justify-center py-4'>
      <Button onClick={isRunning ? pauseTimer : startTimer}>
        {
          isRunning ? (<>
          <Pause/> Pause
          </>) :(
            <>
            <Play/> Play
            </>
          )
        }
      </Button>

      <Button onClick={resetTimer} variant={"outline"}>
        <RotateCcw/>
      </Button>

      <Button onClick={switchSession} variant={"outline"}>
        <SkipForward/>
      </Button>
    </div>
  )
}

export default TimerControler