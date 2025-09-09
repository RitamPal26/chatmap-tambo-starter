// src/tools/mapTools.ts
import { z } from 'zod';

const geocodeLocation = async (locationName: string) => {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}&limit=1`
  );
  const data = await response.json();
  
  if (data.length > 0) {
    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
      display_name: data[0].display_name
    };
  }
  throw new Error(`Location "${locationName}" not found`);
};

const findPlaces = async (placeType: string, nearLocation: string) => {
  // First geocode the location
  const location = await geocodeLocation(nearLocation);
  
  // Use Overpass API to find places
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"="${placeType}"](around:2000,${location.lat},${location.lng});
      way["amenity"="${placeType}"](around:2000,${location.lat},${location.lng});
      relation["amenity"="${placeType}"](around:2000,${location.lat},${location.lng});
    );
    out center;
  `;
  
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: query
  });
  
  const data = await response.json();
  
  return data.elements.map((element: any) => ({
    lat: element.lat || element.center.lat,
    lng: element.lon || element.center.lon,
    name: element.tags?.name || `${placeType}`,
    popup: element.tags?.name || `${placeType}`
  }));
};

export const mapTools = [
  {
    name: "addMarker",
    description: "Add a marker to the map at a specific location",
    tool: async (locationName: string, popup?: string) => {
      const location = await geocodeLocation(locationName);
      return {
        action: "ADD_MARKER",
        data: {
          lat: location.lat,
          lng: location.lng,
          popup: popup || location.display_name
        }
      };
    },
    toolSchema: z.function()
      .args(z.string().describe("Location name"), z.string().optional().describe("Popup text"))
      .returns(z.any())
  },
  
  {
    name: "findPlaces",
    description: "Find places of interest (restaurants, hospitals, etc.) near a location",
    tool: async (placeType: string, nearLocation: string) => {
      const places = await findPlaces(placeType, nearLocation);
      return {
        action: "ADD_MARKERS",
        data: places.slice(0, 10) // Limit to 10 results
      };
    },
    toolSchema: z.function()
      .args(
        z.string().describe("Type of place (restaurant, hospital, bank, etc.)"),
        z.string().describe("Location to search near")
      )
      .returns(z.any())
  },
  
  {
    name: "drawCircle",
    description: "Draw a circle on the map with specified radius",
    tool: async (centerLocation: string, radiusKm: number) => {
      const location = await geocodeLocation(centerLocation);
      return {
        action: "ADD_CIRCLE",
        data: {
          lat: location.lat,
          lng: location.lng,
          radius: radiusKm * 1000 // Convert km to meters
        }
      };
    },
    toolSchema: z.function()
      .args(
        z.string().describe("Center location for the circle"),
        z.number().describe("Radius in kilometers")
      )
      .returns(z.any())
  }
];
