export type LatLng = [number, number]

export const CITY_RESTAURANTS: LatLng = [13.0827, 80.2707]
export const TRANSIT_HUB: LatLng = [13.2, 80.15]
export const HOSTEL_ROOM: LatLng = [13.2118, 80.1352]

const CITY_TO_HUB: LatLng[] = [
  CITY_RESTAURANTS,
  [13.0952, 80.2618],
  [13.1088, 80.2531],
  [13.1215, 80.2402],
  [13.1362, 80.2285],
  [13.1497, 80.2134],
  [13.1639, 80.1993],
  [13.1771, 80.1824],
  [13.1893, 80.1652],
  TRANSIT_HUB,
]

const OUTBOUND = [...CITY_TO_HUB].reverse()
// The return leg runs on a parallel carriageway so both directions stay visible on the map.
const RETURN = CITY_TO_HUB.map(([lat, lng], i): LatLng =>
  i === 0 || i === CITY_TO_HUB.length - 1 ? [lat, lng] : [lat + 0.004, lng + 0.004],
)

/** Hub -> Chennai City Restaurants -> Hub. */
export const VAN_LOOP: LatLng[] = [...OUTBOUND, ...RETURN.slice(1)]
export const RUNNER_ROUTE: LatLng[] = [TRANSIT_HUB, [13.2032, 80.1452], [13.2071, 80.1418], [13.2098, 80.1371], HOSTEL_ROOM]

export const VAN_LOOP_KM = 36
export const RUNNER_KM = 1.8

export type JourneyLeg = 'outbound' | 'return' | 'runner'

/** Splits overall animation progress into the van loop and (for hostel delivery) the runner's last mile. */
export function journeyState(withRunner: boolean, progress: number) {
  const vanShare = withRunner ? 0.75 : 1
  const vanProgress = Math.min(progress / vanShare, 1)
  const runnerProgress = withRunner ? Math.max((progress - vanShare) / (1 - vanShare), 0) : 0
  const leg: JourneyLeg = vanProgress < 0.5 ? 'outbound' : vanProgress < 1 || !withRunner ? 'return' : 'runner'
  const totalKm = VAN_LOOP_KM + (withRunner ? RUNNER_KM : 0)
  const travelledKm = vanProgress * VAN_LOOP_KM + runnerProgress * (withRunner ? RUNNER_KM : 0)
  return { vanProgress, runnerProgress, leg, remainingKm: Math.max(totalKm - travelledKm, 0), totalKm }
}

/** Returns the point at `progress` (0..1) along `path`, plus the travelled portion up to that point. */
export function pointAlongPath(path: LatLng[], progress: number): { point: LatLng; travelled: LatLng[] } {
  const lengths = path.slice(1).map((point, i) => {
    const [lat1, lng1] = path[i]
    const [lat2, lng2] = point
    return Math.hypot(lat2 - lat1, (lng2 - lng1) * Math.cos((lat1 * Math.PI) / 180))
  })
  const total = lengths.reduce((a, b) => a + b, 0)
  let remaining = Math.min(Math.max(progress, 0), 1) * total
  const travelled: LatLng[] = [path[0]]

  for (let i = 0; i < lengths.length; i++) {
    if (remaining <= lengths[i]) {
      const t = lengths[i] === 0 ? 0 : remaining / lengths[i]
      const [lat1, lng1] = path[i]
      const [lat2, lng2] = path[i + 1]
      const point: LatLng = [lat1 + (lat2 - lat1) * t, lng1 + (lng2 - lng1) * t]
      travelled.push(point)
      return { point, travelled }
    }
    remaining -= lengths[i]
    travelled.push(path[i + 1])
  }

  return { point: path[path.length - 1], travelled: path }
}
