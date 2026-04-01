import { useState, useEffect } from 'react';
import PageTitle from '../../components/ui/PageTitle';
import Tabs from '../../components/ui/Tabs';
import ProgramOverview from '../../features/vocationalBridge/ProgramOverview';
import CatalogModul from '../../features/vocationalBridge/CatalogModul';
import Progressmu from '../../features/vocationalBridge/Progressmu';

const TABS = [
    { id: 'overview', label: 'Program Overview' },
    { id: 'catalog', label: 'Catalog Modul' },
    { id: 'progress', label: 'Progressmu' },
];

const VocationalBridgePage = () => {
    const [tab, setTab] = useState('overview');
    useEffect(() => { window.scrollTo(0, 0); }, [tab]);

    return (
        <div className="space-y-6">
            <PageTitle title="Program Transisi Vokasi" />
            <Tabs tabs={TABS} active={tab} onChange={setTab} />
            {tab === 'overview' && <ProgramOverview onMulai={() => setTab('catalog')} />}
            {tab === 'catalog' && <CatalogModul />}
            {tab === 'progress' && <Progressmu />}
        </div>
    );
};

export default VocationalBridgePage;
