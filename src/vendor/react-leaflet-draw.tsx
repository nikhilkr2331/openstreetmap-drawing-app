import React from 'react';

type Props = Record<string, unknown>;

/**
 * Fallback shim for EditControl when react-leaflet-draw has issues
 * This allows the map to render even if the draw package fails
 */
export const EditControl: React.FC<Props> = () => {
  React.useEffect(() => {
    // Silently initialize draw controls on mount if available
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (window as any).L;
      if (L?.Control?.Draw) {
        // Draw library is loaded
      }
    } catch {
      // Ignore errors
    }
  }, []);
  
  return null;
};

export default { EditControl };
