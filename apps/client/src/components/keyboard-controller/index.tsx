import { Dialog } from '@/components/dialogs/dialogs';
import {
  setModifierKeysHeldMap,
  togglePluginSlotDebug
} from '@/features/app/actions';
import { toggleDialog } from '@/features/dialogs/actions';
import { memo, useCallback, useEffect } from 'react';

const KeyboardController = memo(() => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'F5' && e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey) {
      e.preventDefault();

      if (!e.repeat) {
        const url = new URL(window.location.href);

        url.searchParams.set('_refresh', `${Date.now()}`);
        window.location.replace(url.toString());
      }
    }

    if (e.key === 'F4') {
      togglePluginSlotDebug();
    }

    if (e.key === 'F9') {
      e.preventDefault();
      toggleDialog(Dialog.VOICE_DEBUG);
    }

    if (e.key === 'Alt') {
      e.preventDefault();
    }

    setModifierKeysHeldMap({
      Shift: e.shiftKey,
      Control: e.ctrlKey,
      Alt: e.altKey
    });
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setModifierKeysHeldMap({
      Shift: e.shiftKey,
      Control: e.ctrlKey,
      Alt: e.altKey
    });
  }, []);

  const handleBlur = useCallback(() => {
    setModifierKeysHeldMap({
      Shift: false,
      Control: false,
      Alt: false
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [handleKeyDown, handleKeyUp, handleBlur]);
  return null;
});

export { KeyboardController };
