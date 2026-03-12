
"use client";

import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { INITIAL_LAND_RECORDS } from '@/lib/mock-data';
import { Layers, Fullscreen, MousePointer2 } from 'lucide-react';

// Dynamically import map to avoid SSR issues with Leaflet
const GISMap = dynamic(() => import('@/components/gis-map'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-accent/20 rounded-xl">
      <div className="flex flex-col items-center gap-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium text-muted-foreground">Initializing GIS Engine...</p>
      </div>
    </div>
  )
});

export default function MapViewPage() {
  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Interactive GIS View</h1>
          <p className="text-muted-foreground mt-1">Spatial visualization of government land assets with real-time status.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center px-3 py-1.5 bg-white rounded-lg border text-xs font-medium gap-2">
            <MousePointer2 className="w-3.5 h-3.5" />
            Click markers for details
          </div>
        </div>
      </div>

      <Card className="flex-1 border-none shadow-sm overflow-hidden flex flex-col">
        <CardHeader className="bg-white border-b py-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              State-wide Land Mapping
            </CardTitle>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-accent rounded-md transition-colors" title="Toggle Satellite">
                <Fullscreen className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0 relative">
          <GISMap records={INITIAL_LAND_RECORDS} />
        </CardContent>
      </Card>
    </div>
  );
}
