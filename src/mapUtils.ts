import { Map } from 'maplibre-gl';

export const DEFAULT_SATELLITE_MAXZOOM = 20;

export function setupSatelliteSource(map: Map, maxzoom: number, visibility: 'visible' | 'none' = 'none') {
  const sourceId = 'satellite-tiles';
  const layerId = 'satellite-layer';

  if (map.getLayer(layerId)) map.removeLayer(layerId);
  if (map.getSource(sourceId)) map.removeSource(sourceId);

  map.addSource(sourceId, {
    type: 'raster',
    tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
    tileSize: 256,
    maxzoom: maxzoom,
    attribution: 'Tiles © Esri — Source: Esri, Maxar, NASA',
  });

  const layers = map.getStyle().layers;
  
  /**
   * LAYER ORDERING LOGIC:
   * layers[0] is the absolute bottom (usually the OSM basemap).
   * We want the satellite layer to be at index 1.
   * Therefore, we insert it BEFORE layers[1].
   */
  const beforeId = layers.length > 1 ? layers[1].id : undefined;

  map.addLayer({
    id: layerId,
    type: 'raster',
    source: sourceId,
    layout: { visibility: visibility },
  }, beforeId);
}

