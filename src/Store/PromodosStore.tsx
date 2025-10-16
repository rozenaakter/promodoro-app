
import { create } from 'zustand';

export type SessionType =  "work"|"shortBreak"|"longBreak";

interface PomodoroSore {
    // timer state 
    timeLeft:number
    isRunning:boolean
    currentSession:SessionType
    sessionCount:number


    // setting
    workDuration:number
    shortBreakDuration:number
    longBreakDuration:number

    // Actions

    startTimer: () => void
    pauseTimer: () => void
    resetTimer: () => void
    switchSession: () => void
    tick: () => void
    setDuration: (session:SessionType, duration:number) => void
    bgColor: () => string
}

// let interval:NodeJS.Timeout | null= null;

export const usePromodoroStore = create<PomodoroSore>((set,get) => ({
    // initial state
    timeLeft:25 * 60, //25 minute
    isRunning:false,
    currentSession:"work",
    sessionCount:0,

    // Default duration
    workDuration:25 * 60,
    shortBreakDuration:5 * 60,
    longBreakDuration: 15 * 60,

    // Actions

    startTimer: () =>{
        // set({isRunning: true})
        if(get().isRunning) return;
        set({isRunning:true});
        
    },
    pauseTimer: () => {
        set({isRunning: false});
    },


    resetTimer: () => {
        const {currentSession,workDuration, shortBreakDuration, longBreakDuration} = get()

        const duration = currentSession === "work" ? workDuration : currentSession === "shortBreak" ? shortBreakDuration : longBreakDuration

        set({
            isRunning:false,
            timeLeft:duration
        })
    },

    tick: () =>{
        const {timeLeft, isRunning} = get()

        if(isRunning && timeLeft > 0){
            set({
                timeLeft:timeLeft - 1
            })
        } else if(timeLeft === 0){
            get().switchSession()
        }
    },
    switchSession: () =>{
        const {currentSession,sessionCount,workDuration,shortBreakDuration,longBreakDuration} = get()

        let nextSession : SessionType
        let newSessionCount = sessionCount

        if(currentSession === "work") {
            newSessionCount +=1

            nextSession = newSessionCount % 4 === 0 ? "longBreak" : "shortBreak"
        } else {
            nextSession = 'work'
        }
        const duration = nextSession === "work" ? workDuration: nextSession === "shortBreak" ? shortBreakDuration : longBreakDuration

        set({
            currentSession:nextSession,
            timeLeft:duration,
            isRunning:false,
            sessionCount:newSessionCount
        })

    },
    setDuration:(session:SessionType,duration:number) =>{
        const updates:
        Partial<PomodoroSore> = {}

        if(session === 'work'){
            updates.workDuration = duration
        }else if (session === "shortBreak"){
            updates.shortBreakDuration = duration
        } else{
            updates.longBreakDuration = duration
        }

        const {currentSession} = get()
        if(currentSession === session) {
            updates.timeLeft = duration
        }
        set(updates)
    },
    bgColor: () =>{
        const {currentSession} = get()
        if (currentSession === "work") return "bg-red-200"
        if(currentSession === "shortBreak") return 'bg-green-200'
        if(currentSession === "longBreak") return "bg-blue-200"
        return "bg-red-500"
    }
}))