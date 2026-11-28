export function isValidCoordinate(latitude, longitude) {
  return (
    Number.isFinite(Number(latitude)) &&
    Number.isFinite(Number(longitude)) &&
    Number(latitude) >= -90 &&
    Number(latitude) <= 90 &&
    Number(longitude) >= -180 &&
    Number(longitude) <= 180
  )
}

export function leafletFromGeoJsonCoordinate(coordinate) {
  if (!Array.isArray(coordinate) || coordinate.length < 2) return null

  const longitude = Number(coordinate[0])
  const latitude = Number(coordinate[1])
  if (!isValidCoordinate(latitude, longitude)) return null

  return [latitude, longitude]
}
