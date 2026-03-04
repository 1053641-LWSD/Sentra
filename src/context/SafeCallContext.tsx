// src/context/SafeCallContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useRef,
  ReactNode,
} from 'react';

type CallStatus = 'idle' | 'ringing' | 'active' | 'ending';

interface SafeCallContextType {
  callStatus: CallStatus;
  callDuration: number;
  callerName: string;
  startCall: (callerName?: string) => void;
  endCall: () => void;
  escalateToSOS: () => void;
}

const SafeCallContext = createContext<SafeCallContextType | undefined>(
  undefined,
);

const CALLER_NAMES = ['Emma', 'Alex', 'Jordan', 'Taylor', 'Mom', 'Riley'];

const AI_SCRIPTS = [
  "Hey! So glad you called, I was just thinking about you.",
  "Are you still coming over later? I made that pasta you love.",
  "Oh really? That sounds so annoying, what did they say?",
  "I know right? Anyway, I'll be up for a while so just come by whenever.",
  "Yeah totally, let me know when you're close and I'll buzz you in.",
  "No worries at all! I'm literally just watching TV, no rush.",
];

export const SafeCallProvider = ({children}: {children: ReactNode}) => {
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [callerName, setCallerName] = useState('Emma');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCall = (name?: string) => {
    const selectedName =
      name || CALLER_NAMES[Math.floor(Math.random() * CALLER_NAMES.length)];
    setCallerName(selectedName);
    setCallStatus('ringing');
    setCallDuration(0);

    // Auto-answer after 2 seconds
    setTimeout(() => {
      setCallStatus('active');
      timerRef.current = setInterval(() => {
        setCallDuration(d => d + 1);
      }, 1000);
    }, 2000);
  };

  const endCall = () => {
    setCallStatus('ending');
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => {
      setCallStatus('idle');
      setCallDuration(0);
    }, 1000);
  };

  const escalateToSOS = () => {
    endCall();
    // Would trigger SOS flow in real implementation
    console.log('ESCALATING TO SOS FROM CALL');
  };

  return (
    <SafeCallContext.Provider
      value={{
        callStatus,
        callDuration,
        callerName,
        startCall,
        endCall,
        escalateToSOS,
      }}>
      {children}
    </SafeCallContext.Provider>
  );
};

export const useSafeCall = () => {
  const ctx = useContext(SafeCallContext);
  if (!ctx) throw new Error('useSafeCall must be used within SafeCallProvider');
  return ctx;
};

export {AI_SCRIPTS};
