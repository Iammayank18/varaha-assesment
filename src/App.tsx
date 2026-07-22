import MapView from "./components/MapView";
import Sidebar from "./components/Sidebar";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { MarkerData } from "./types";

const App = () => {
  const [markers, setMarkers] = useLocalStorage<MarkerData[]>("markers", []);

  return (
    <div className="flex h-screen w-screen flex-col-reverse md:flex-row">
      <Sidebar markers={markers} />
      <main className="flex-1">
        <MapView markers={markers} setMarkers={setMarkers} />
      </main>
    </div>
  );
};

export default App;
