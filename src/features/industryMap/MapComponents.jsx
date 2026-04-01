import { useMap } from 'react-leaflet';

export const MapFlyTo = ({ position }) => {
    const map = useMap();
    if (position) map.flyTo(position, 16, { duration: 1 });
    return null;
};

export const ZoomControl = () => {
    const map = useMap();
    return (
        <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-1">
            <button onClick={() => map.zoomIn()} className="w-9 h-9 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer text-lg font-light">+</button>
            <button onClick={() => map.zoomOut()} className="w-9 h-9 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer text-lg font-light">−</button>
        </div>
    );
};
