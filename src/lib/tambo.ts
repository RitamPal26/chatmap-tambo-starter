/**
 * @file tambo.ts - Fixed schema version
 */

import { z } from "zod";
import type { TamboComponent, TamboTool } from "@tambo-ai/react";
import MapWrapper from "@/components/Map/MapWrapper";
import { addMapMarker, findMapPlaces, drawMapCircle } from "@/services/map-tools";

// Fix the schema definitions
const mapDataSchema = z.object({
  markers: z.array(z.object({
    lat: z.number().describe("Latitude coordinate"),
    lng: z.number().describe("Longitude coordinate"),
    popup: z.string().describe("Marker popup text")
  })).optional().default([]),
  circles: z.array(z.object({
    lat: z.number().describe("Circle center latitude"),
    lng: z.number().describe("Circle center longitude"),
    radius: z.number().describe("Circle radius in meters")
  })).optional().default([]),
  center: z.array(z.number()).length(2).optional().default([13.0827, 80.2707]).describe("Map center coordinates [lat, lng]"),
  zoom: z.number().optional().default(13).describe("Map zoom level"),
  message: z.string().optional().describe("Status message")
});

export const tools: TamboTool[] = [
  {
    name: "addMapMarker",
    description: "Add a marker to the map at a specific location with optional custom label",
    tool: addMapMarker,
  },
  {
    name: "findMapPlaces",
    description: "Find places of interest like restaurants, hospitals, banks, etc. near a location",
    tool: findMapPlaces,
  },
  {
    name: "drawMapCircle", 
    description: "Draw a circle on the map with specified radius around a location",
    tool: drawMapCircle,
  },
];

export const components: TamboComponent[] = [
  {
    name: "InteractiveMap",
    description: "Interactive map component that displays markers, circles, and geographic data",
    component: MapWrapper,
    propsSchema: mapDataSchema,
  },
];
