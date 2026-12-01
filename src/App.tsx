import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { TerminalKey } from './data/citraahaData';
import { PresentationView } from './components/PresentationView';

export default function App() {
  const [terminal, setTerminal] = useState<TerminalKey>('domestic');

  return (
    <MotionConfig reducedMotion="user">
      <PresentationView terminal={terminal} onTerminalChange={setTerminal} />
    </MotionConfig>
  );
}

