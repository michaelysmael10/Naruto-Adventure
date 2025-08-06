import { useEffect } from 'react';

export const useKeyboardControls = (onKeyPress: (key: string) => void) => {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      event.preventDefault();
      onKeyPress(event.code);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onKeyPress]);
};