import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function Map() {
  return (
    <MapContainer
      center={[31.5204, 74.3587]} // Lahore
      zoom={13}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[31.5204, 74.3587]}>
        <Popup>
          Lahore, Pakistan
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default Map;