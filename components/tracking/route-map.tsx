'use client'

import 'leaflet/dist/leaflet.css'
import { useMemo } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from 'react-leaflet'
import {
  CITY_RESTAURANTS,
  HOSTEL_ROOM,
  RUNNER_ROUTE,
  TRANSIT_HUB,
  VAN_LOOP,
  journeyState,
  pointAlongPath,
} from '@/lib/route'

const svg = (paths: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`

const BUILDING_PATHS =
  '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'
const TRUCK_PATHS =
  '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'
const SCOOTER_PATHS =
  '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h3l2 7.5"/><path d="M5.5 17.5 9 10h6l3.5 7.5"/><path d="M12 10V6"/>'
const HOME_PATHS =
  '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'

const hubIcon = L.divIcon({
  className: 'map-marker',
  html: `<div class="map-hub">${svg(BUILDING_PATHS)}</div>`,
  iconSize: [44, 52],
  iconAnchor: [22, 52],
  tooltipAnchor: [0, -52],
})

const hostelIcon = L.divIcon({
  className: 'map-marker',
  html: `<div class="map-hub">${svg(HOME_PATHS)}</div>`,
  iconSize: [44, 52],
  iconAnchor: [22, 52],
  tooltipAnchor: [0, -52],
})

const cityIcon = L.divIcon({
  className: 'map-marker',
  html: '<div class="map-city"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

const movingIcon = (paths: string, moving: boolean) =>
  L.divIcon({
    className: 'map-marker',
    html: `<div class="map-van${moving ? ' is-moving' : ''}">${svg(paths)}</div>`,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
  })

const bounds = L.latLngBounds([...VAN_LOOP, ...RUNNER_ROUTE]).pad(0.15)

type RouteMapProps = { progress: number; moving: boolean; withRunner: boolean }

export default function RouteMap({ progress, moving, withRunner }: RouteMapProps) {
  const { vanProgress, runnerProgress, leg } = journeyState(withRunner, progress)
  const van = pointAlongPath(VAN_LOOP, vanProgress)
  const runner = pointAlongPath(RUNNER_ROUTE, runnerProgress)
  const onRunnerLeg = leg === 'runner'
  const icon = useMemo(
    () => movingIcon(onRunnerLeg ? SCOOTER_PATHS : TRUCK_PATHS, moving),
    [onRunnerLeg, moving],
  )

  return (
    <MapContainer bounds={bounds} scrollWheelZoom className="size-full" attributionControl>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <Polyline positions={VAN_LOOP} pathOptions={{ color: '#282c3f', weight: 4, opacity: 0.7, dashArray: '10 10' }} />
      {withRunner && (
        <Polyline positions={RUNNER_ROUTE} pathOptions={{ color: '#282c3f', weight: 4, opacity: 0.7, dashArray: '4 8' }} />
      )}
      <Polyline positions={van.travelled} pathOptions={{ color: '#fc8019', weight: 6, opacity: 0.95, lineCap: 'round' }} />
      {withRunner && runnerProgress > 0 && (
        <Polyline positions={runner.travelled} pathOptions={{ color: '#fc8019', weight: 6, opacity: 0.95, lineCap: 'round' }} />
      )}

      <Marker position={CITY_RESTAURANTS} icon={cityIcon}>
        <Tooltip permanent direction="left" offset={[-10, 0]} className="map-label">
          Chennai City Restaurants
        </Tooltip>
      </Marker>
      <Marker position={TRANSIT_HUB} icon={hubIcon} zIndexOffset={500}>
        <Tooltip permanent direction="top" className="map-label">
          A.V.V. Transit Hub
        </Tooltip>
      </Marker>
      {withRunner && (
        <Marker position={HOSTEL_ROOM} icon={hostelIcon} zIndexOffset={400}>
          <Tooltip permanent direction="top" className="map-label">
            {"Student's Hostel Room"}
          </Tooltip>
        </Marker>
      )}
      <Marker position={onRunnerLeg ? runner.point : van.point} icon={icon} zIndexOffset={1000} keyboard={false} />
    </MapContainer>
  )
}
