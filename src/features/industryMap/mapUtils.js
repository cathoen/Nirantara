import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export const createIcon = (color, dimmed, isSelected, name) => {
    const size = isSelected ? 18 : 13;
    const anchor = size / 2;
    return L.divIcon({
        className: '',
        html: `<div style="display:flex;flex-direction:column;align-items:center;opacity:${dimmed ? 0.2 : 1}">
            ${isSelected ? `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:${size + 12}px;height:${size + 12}px"><div style="position:absolute;inset:0;border-radius:50%;background:${color};opacity:0.2"></div><div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div></div>` : `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`}
            <div style="margin-top:3px;background:white;border-radius:4px;padding:1px 5px;font-size:10px;font-weight:600;color:#374151;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.15);max-width:100px;overflow:hidden;text-overflow:ellipsis">${name}</div>
        </div>`,
        iconSize: [100, 40],
        iconAnchor: [50, anchor],
    });
};

export const userIcon = L.divIcon({
    className: '',
    html: `<div style="display:flex;flex-direction:column;align-items:center">
        <div style="position:absolute;width:26px;height:26px;border-radius:50%;background:#1F3A6F;opacity:0.2;top:-5px;left:50%;transform:translateX(-50%)"></div>
        <div style="width:16px;height:16px;border-radius:50%;background:#1F3A6F;border:3px solid white;box-shadow:0 2px 8px rgba(31,58,111,0.5);position:relative"></div>
        <div style="margin-top:3px;background:#1F3A6F;border-radius:4px;padding:1px 5px;font-size:10px;font-weight:600;color:white;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.2)">Lokasiku</div>
    </div>`,
    iconSize: [70, 40],
    iconAnchor: [35, 8],
});
