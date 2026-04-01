import { useState } from 'react';
import PageTitle from '../../components/ui/PageTitle';
import Dropdown from '../../components/ui/Dropdown';
import Accordion from '../../components/ui/Accordion';

const DATA = {
  'Teknologi Informasi': [
    {
      category: 'Software Development',
      tools: [
        { id: 'vscode', name: 'VS Code + Extensions', desc: 'Editor utama industri. Kuasai debugging, Git integration & plugin ekosistem' },
        { id: 'git', name: 'Git & GitHub', desc: 'Version control wajib. Branching, pull request, dan kolaborasi tim' },
        { id: 'docker', name: 'Docker & Containerization', desc: 'Pelajari lebih lanjut agar sesuai standar DevOps industri saat ini' },
        { id: 'postman', name: 'Postman / REST API Testing', desc: 'Pengujian API yang digunakan di hampir semua proyek backend modern' },
      ],
    },
    {
      category: 'Data & AI',
      tools: [
        { id: 'python', name: 'Python', desc: 'Bahasa utama untuk data science, machine learning, dan otomasi' },
        { id: 'jupyter', name: 'Jupyter Notebook', desc: 'Eksplorasi data interaktif yang digunakan luas di industri' },
        { id: 'tensorflow', name: 'TensorFlow / PyTorch', desc: 'Framework deep learning standar industri' },
        { id: 'tableau', name: 'Tableau / Power BI', desc: 'Visualisasi data untuk business intelligence' },
      ],
    },
    {
      category: 'UI/UX Design',
      tools: [
        { id: 'figma', name: 'Figma', desc: 'Tool desain kolaboratif paling populer di industri saat ini' },
        { id: 'protopie', name: 'ProtoPie', desc: 'Prototyping interaktif tingkat lanjut' },
        { id: 'maze', name: 'Maze', desc: 'Platform user testing dan riset desain' },
      ],
    },
  ],
  'Bisnis & Manajemen': [
    {
      category: 'Produktivitas',
      tools: [
        { id: 'notion', name: 'Notion', desc: 'Manajemen proyek dan dokumentasi tim' },
        { id: 'slack', name: 'Slack', desc: 'Komunikasi tim berbasis channel' },
        { id: 'trello', name: 'Trello / Jira', desc: 'Manajemen tugas dan sprint agile' },
      ],
    },
  ],
};

const BIDANG_LIST = Object.keys(DATA);

const CategoryCard = ({ category, tools, checked, onToggle }) => {
  const count = tools.filter(t => checked[t.id]).length;
  const badge = <><strong className="text-gray-800">{count}</strong>&nbsp;/ {tools.length} tools</>;

  return (
    <Accordion title={category} badge={badge}>
      {tools.map((tool, i) => (
        <div
          key={tool.id}
          className={`flex items-start gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:bg-gray-50 transition-colors ${i !== 0 ? 'border-t border-gray-100' : ''}`}
          onClick={() => onToggle(tool.id)}
        >
          <div className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded-lg border-2 flex items-center justify-center transition-colors ${checked[tool.id] ? 'bg-primary border-primary' : 'border-gray-300 bg-white'}`}>
            {checked[tool.id] && (
              <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm sm:text-base">{tool.name}</p>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">{tool.desc}</p>
          </div>
        </div>
      ))}
    </Accordion>
  );
};

const STORAGE_KEY = 'industry-tools-checked';

const IndustryToolsPage = () => {
  const [bidang, setBidang] = useState(BIDANG_LIST[0]);
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  });

  const toggle = (id) => setChecked(prev => {
    const next = { ...prev, [id]: !prev[id] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  });

  return (
    <div className="space-y-6">
      <PageTitle title="Checklist Alat Industri" />

      <div className="flex items-center gap-3">
        <span className="text-sm sm:text-base text-gray-500">Bidang:</span>
        <Dropdown value={bidang} options={BIDANG_LIST} onChange={setBidang} dot className="!w-48 sm:!w-56" />
      </div>

      {/* Categories */}
      {DATA[bidang].map(({ category, tools }) => (
        <CategoryCard
          key={category}
          category={category}
          tools={tools}
          checked={checked}
          onToggle={toggle}
        />
      ))}
    </div>
  );
};

export default IndustryToolsPage;
