// components/Map/MapWrapper.tsx
"use client";
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const MapWrapper = (props: any) => {
  const Map = useMemo(() => dynamic(
    () => import('./MapComponent').then((mod) => ({ default: mod.InteractiveMap })),
    { 
      ssr: false,
      loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )
    }
  ), []);

  return <Map {...props} />;
};

export default MapWrapper;
