import { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import PageTitle from '../../components/ui/PageTitle';
import SearchBar from '../../components/ui/SearchBar';
import { PLACES, CATEGORY_COLORS, USER_POS, haversine } from '../../features/industryMap/data';
import { createIcon, userIcon } from '../../features/industryMap/mapUtils';
import { MapFlyTo, ZoomControl } from '../../features/industryMap/MapComponents';
import FilterPanel from '../../features/industryMap/FilterPanel';
import JobCard from '../../features/industryMap/JobCard';
import JobDetailPanel from '../../features/industryMap/JobDetailPanel';
import MapLegend from '../../features/industryMap/MapLegend';

const toggleSet = (setter, val) => setter(prev => {
    const next = new Set(prev);
    next.has(val) ? next.delete(val) : next.add(val);
    return next;
});

const LocalIndustryMapPage = () => {
    const mapRef = useRef(null);
    const [search, setSearch] = useState('');
    const [radius, setRadius] = useState('1 km');
    const [selected, setSelected] = useState(null);
    const [activeCategories, setActiveCategories] = useState(new Set(Object.keys(CATEGORY_COLORS)));
    const [filterKategori, setFilterKategori] = useState(new Set());
    const [filterTipe, setFilterTipe] = useState(new Set());
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 5;

    const radiusKm = parseInt(radius);
    const inRadius = PLACES.filter(p => haversine(USER_POS, [p.lat, p.lng]) <= radiusKm);
    const allJobs = inRadius.flatMap(place => place.jobs.map(job => ({ place, job })));

    const filtered = allJobs.filter(({ place, job }) =>
        activeCategories.has(place.category) &&
        (filterKategori.size === 0 || filterKategori.has(place.category)) &&
        (filterTipe.size === 0 || filterTipe.has(job.type)) &&
        (place.name.toLowerCase().includes(search.toLowerCase()) ||
            job.title.toLowerCase().includes(search.toLowerCase()))
    );

    const activeFilterCount = filterKategori.size + filterTipe.size + (radius !== '1 km' ? 1 : 0);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginatedMobile = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const resetPage = () => setPage(1);

    const toggleCategory = (cat) => {
        resetPage(); setActiveCategories(prev => {
            const next = new Set(prev);
            next.has(cat) ? next.delete(cat) : next.add(cat);
            return next;
        });
    };

    return (
        <div className="space-y-4">
            <PageTitle title="Peta Industri Lokal" />

            <div className="flex flex-col lg:flex-row gap-4 lg:h-[calc(100vh-200px)] lg:min-h-[500px]">
                {/* sidebar */}
                <div className="lg:w-80 flex-shrink-0 flex flex-col gap-3 lg:overflow-hidden">
                    <SearchBar value={search} onChange={e => { resetPage(); setSearch(e.target.value); }} placeholder="Cari posisi/tempat..." />

                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-[#F1FFEF] text-[#2A6D1F] border border-[#1DDA00] rounded-lg px-3 py-1 font-medium flex-shrink-0">Bekasi, Jawa Barat</span>
                        <FilterPanel
                            radius={radius} setRadius={setRadius}
                            filterKategori={filterKategori} setFilterKategori={setFilterKategori}
                            filterTipe={filterTipe} setFilterTipe={setFilterTipe}
                            activeFilterCount={activeFilterCount}
                            toggleSet={toggleSet}
                        />
                    </div>

                    <p className="text-xs text-gray-500">{filtered.length} lowongan ditemukan</p>

                    <div className="lg:flex-1 lg:overflow-y-auto space-y-3 pr-1">
                        {/* Mobile */}
                        <div className="lg:hidden space-y-3">
                            {paginatedMobile.map(({ place, job }, i) => (
                                <JobCard
                                    key={`${place.id}-${i}`}
                                    place={place} job={job}
                                    isSelected={selected?.place.id === place.id && selected?.job.title === job.title}
                                    onClick={() => {
                                        setSelected({ place, job });
                                        mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }}
                                />
                            ))}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center gap-2 pt-2">
                                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                        className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40">
                                        ‹
                                    </button>
                                    <span className="text-xs text-gray-500">{page} / {totalPages}</span>
                                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                        className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40">
                                        ›
                                    </button>
                                </div>
                            )}
                        </div>
                        {/* Desktop */}
                        <div className="hidden lg:block space-y-3">
                            {filtered.map(({ place, job }, i) => (
                                <JobCard
                                    key={`${place.id}-${i}`}
                                    place={place} job={job}
                                    isSelected={selected?.place.id === place.id && selected?.job.title === job.title}
                                    onClick={() => setSelected({ place, job })}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* map */}
                <div ref={mapRef} className="h-[600px] sm:h-[400px] lg:h-auto lg:flex-1 rounded-xl overflow-hidden border border-gray-200 relative" style={{ zIndex: 0 }}>
                    <MapContainer center={USER_POS} zoom={14} zoomControl={false} className="w-full h-full">
                        <TileLayer
                            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                        />
                        <Circle center={USER_POS} radius={radiusKm * 1000} pathOptions={{ color: '#1F3A6F', fillColor: '#1F3A6F', fillOpacity: 0.06, weight: 1.5, dashArray: '6 4' }} />
                        <Marker position={USER_POS} icon={userIcon} />
                        <MapFlyTo position={selected ? [selected.place.lat, selected.place.lng] : null} />
                        <ZoomControl />
                        {inRadius.map(place => (
                            <Marker
                                key={place.id}
                                position={[place.lat, place.lng]}
                                icon={createIcon(CATEGORY_COLORS[place.category], !activeCategories.has(place.category), selected?.place.id === place.id, place.name)}
                                eventHandlers={{ click: () => setSelected({ place, job: place.jobs[0] }) }}
                            />
                        ))}
                    </MapContainer>

                    <JobDetailPanel selected={selected} onClose={() => setSelected(null)} />
                    <MapLegend activeCategories={activeCategories} onToggle={toggleCategory} />
                </div>
            </div>
        </div>
    );
};

export default LocalIndustryMapPage;
