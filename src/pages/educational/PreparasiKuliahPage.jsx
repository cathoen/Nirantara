import { useState, useEffect } from 'react';
import PageTitle from '../../components/ui/PageTitle';
import Tabs from '../../components/ui/Tabs';
import SearchBar from '../../components/ui/SearchBar';
import PemetaanSkill from '../../features/preparasiKuliah/PemetaanSkill';
import InformasiKursus from '../../features/preparasiKuliah/InformasiKursus';

const TABS = [
    { id: 'pemetaan', label: 'Pemetaan Skill' },
    { id: 'kursus', label: 'Informasi Kursus' },
];

const PreparasiKuliahPage = () => {
    const [tab, setTab] = useState('pemetaan');
    const [search, setSearch] = useState('');
    useEffect(() => { window.scrollTo(0, 0); }, [tab]);

    return (
        <div className="space-y-6">
            <PageTitle title="Preparasi Kuliah" />
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Tabs tabs={TABS} active={tab} onChange={t => { setTab(t); setSearch(''); }} />
                {tab === 'kursus' && (
                    <SearchBar
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Cari..."
                        className="w-full sm:w-64 sm:ml-auto mt-4 sm:mt-0"
                    />
                )}
            </div>
            {tab === 'pemetaan' ? <PemetaanSkill /> : <InformasiKursus search={search} />}
        </div>
    );
};

export default PreparasiKuliahPage;
