import { useShapeStore } from "../store/shapeStore";

const ExportButton = () => {
  const features = useShapeStore((s) => s.features);

  const exportGeoJSON = () => {
    const geojson = {
      type: "FeatureCollection",
      features,
    };

    const blob = new Blob([JSON.stringify(geojson, null, 2)], {
      type: "application/json",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "shapes.geojson";
    link.click();
  };

  return (
    <button
      onClick={exportGeoJSON}
      style={{ position: "absolute", bottom: 20, left: 20, zIndex: 1000 }}
    >
      Export GeoJSON
    </button>
  );
};

export default ExportButton;
