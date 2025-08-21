import { useState, useRef } from 'react';

export const useThrottle = <T>(value: T, limit: number): T => {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  if (Date.now() - lastRan.current >= limit) {
    setThrottledValue(value);
    lastRan.current = Date.now();
  }

  return throttledValue;
};