// services/map-tools.ts
"use server";

interface MapMarker {
  lat: number;
  lng: number;
  popup: string;
}

interface MapCircle {
  lat: number;
  lng: number;
  radius: number;
}

interface LocationResult {
  lat: number;
  lng: number;
  display_name: string;
}

interface MapData {
  markers: MapMarker[];
  circles: MapCircle[];
  center: [number, number];
  zoom: number;
  message: string;
}

// Add delay between API calls to avoid rate limiting
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Geocoding helper with error handling
const geocodeLocation = async (locationName: string): Promise<LocationResult> => {
  try {
    await delay(1000); // Add 1 second delay to avoid rate limiting
    
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}&limit=1`,
      {
        headers: {
          'User-Agent': 'ChatMap/1.0 (your.email@example.com)' // Add User-Agent
        }
      }
    );
    
    if (response.status === 403) {
      throw new Error("API rate limit exceeded. Please try again in a moment.");
    }
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        display_name: data[0].display_name
      };
    }
    throw new Error(`Location "${locationName}" not found`);
  } catch (error) {
    if (error.message.includes('rate limit')) {
      throw error;
    }
    throw new Error(`Could not find location "${locationName}": ${error.message}`);
  }
};

export const addMapMarker = async (params: {
  locationName: string;
  label?: string;
}): Promise<MapData> => {
  try {
    const location = await geocodeLocation(params.locationName);
    
    return {
      markers: [{
        lat: location.lat,
        lng: location.lng,
        popup: params.label || location.display_name.split(',')[0]
      }],
      circles: [],
      center: [location.lat, location.lng],
      zoom: 14,
      message: `Added marker at ${location.display_name.split(',')[0]}`
    };
  } catch (error) {
    return {
      markers: [],
      circles: [],
      center: [13.0827, 80.2707], // Default to Chennai
      zoom: 13,
      message: `Error: ${error.message}`
    };
  }
};

export const findMapPlaces = async (params: {
  placeType: string;
  nearLocation: string;
  limit?: number;
}): Promise<MapData> => {
  try {
    const centerLocation = await geocodeLocation(params.nearLocation);
    await delay(1000); // Additional delay between API calls
    
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(params.placeType + ' near ' + params.nearLocation)}&limit=${params.limit || 5}`,
      {
        headers: {
          'User-Agent': 'ChatMap/1.0 (your.email@example.com)'
        }
      }
    );
    
    if (response.status === 403) {
      throw new Error("API rate limit exceeded. Please try again in a moment.");
    }
    
    const data = await response.json();
    
    const markers: MapMarker[] = data.map((place: any) => ({
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lon),
      popup: place.display_name.split(',')[0] || params.placeType
    }));

    return {
      markers,
      circles: [],
      center: [centerLocation.lat, centerLocation.lng],
      zoom: 13,
      message: `Found ${markers.length} ${params.placeType}(s) near ${params.nearLocation}`
    };
  } catch (error) {
    return {
      markers: [],
      circles: [],
      center: [13.0827, 80.2707],
      zoom: 13,
      message: `Error: ${error.message}`
    };
  }
};

export const drawMapCircle = async (params: {
  centerLocation: string;
  radiusKm: number;
}): Promise<MapData> => {
  try {
    const location = await geocodeLocation(params.centerLocation);
    
    return {
      markers: [],
      circles: [{
        lat: location.lat,
        lng: location.lng,
        radius: params.radiusKm * 1000
      }],
      center: [location.lat, location.lng],
      zoom: 12,
      message: `Drew ${params.radiusKm}km circle around ${location.display_name.split(',')[0]}`
    };
  } catch (error) {
    return {
      markers: [],
      circles: [],
      center: [13.0827, 80.2707],
      zoom: 13,
      message: `Error: ${error.message}`
    };
  }
};

export type { MapMarker, MapCircle, MapData };
