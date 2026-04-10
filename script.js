// Database v6: Persists Resources, Progress, and UI Preferences
let db = JSON.parse(localStorage.getItem('edrise_v5')) || { resources: {}, progress: {} };
let view = 'landing', selCls = null, selSub = null, selCh = null;

function togglePeepHole() { 
    document.body.classList.toggle('show-light'); 
    renderAll(); 
}

const syllabus = {
    9: { 'Maths': ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations', 'Lines and Angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Heron\'s Formula', 'Surface Areas', 'Statistics'], 'Science': ['Matter', 'Purity', 'Atoms', 'Structure', 'Cell', 'Tissues', 'Motion', 'Force', 'Gravitation', 'Work', 'Sound', 'Food'], 'SST': ['French Revolution', 'Socialism', 'Nazism', 'Physical India', 'Drainage', 'Climate', 'Democracy', 'Design', 'Politics', 'Poverty'], 'English': ['Fun They Had', 'Sound of Music', 'Little Girl', 'Beautiful Mind', 'Snake', 'Childhood', 'Top', 'Kathmandu'] },
    10: { 'Maths': ['Real Numbers', 'Polynomials', 'Linear Eq', 'Quadratic', 'AP', 'Triangles', 'Coordinate', 'Trigonometry', 'App Trig', 'Circles', 'Areas', 'Volumes', 'Stats', 'Prob'], 'Science': ['Chemical Reactions', 'Acids', 'Metals', 'Carbon', 'Life Processes', 'Control', 'Reproduce', 'Heredity', 'Light', 'Human Eye', 'Electricity', 'Magnetic', 'Environment'], 'SST': ['Nationalism Europe', 'Nationalism India', 'Global World', 'Print', 'Resources', 'Forest', 'Water', 'Agriculture', 'Power', 'Federalism', 'Outcome', 'Development', 'Sectors'], 'English': ['Letter to God', 'Mandela', 'Flying', 'Anne Frank', 'India', 'Bus', 'Benares', 'Proposal'] },
    11: { 'Physics': ['Units', 'Motion Line', 'Motion Plane', 'Laws', 'Energy', 'Particles', 'Gravitation', 'Solids', 'Fluids', 'Thermo', 'Kinetic', 'Oscillations', 'Waves'], 'Chemistry': ['Concepts', 'Atom', 'Elements', 'Bonding', 'Thermo', 'Equilibrium', 'Redox', 'Organic', 'Hydrocarbons'], 'Maths': ['Sets', 'Functions', 'Trig', 'Complex', 'Linear', 'P&C', 'Binomial', 'Series', 'Lines', 'Conics', '3D', 'Limits', 'Stats', 'Prob'], 'English': ['Lady', 'Not Afraid', 'Tut', 'Adventure', 'Silk Road', 'Top', 'Father'] },
    12: { 'Physics': ['Charges', 'Potential', 'Current', 'Magnetism', 'Matter', 'Induction', 'AC', 'Waves', 'Ray Optics', 'Wave Optics', 'Dual', 'Atoms', 'Nuclei', 'Semiconductors'], 'Chemistry': ['Solutions', 'Electro', 'Kinetics', 'd&f Block', 'Coordination', 'Haloalkanes', 'Alcohols', 'Aldehydes', 'Amines', 'Biomolecules'], 'Maths': ['Functions', 'Inv Trig', 'Matrices', 'Det', 'Diff', 'App Diff', 'Integrals', 'App Int', 'Diff Eq', 'Vectors', '3D', 'LPP', 'Prob'], 'English': ['Last Lesson', 'Spring', 'Water', 'Rattrap', 'Indigo', 'Pancakes', 'Interview', 'Going Places', 'Sixty-six', 'Beauty'] }
};

// --- CORE UTILITIES ---
function getYT(u) { return u.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|live|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i)?.[1]; }

function openTheater(u, t, title) { 
    if(t==='note') return window.open(u,'_blank'); 
    const id = getYT(u); 
    
    // FUTURISTIC AMBILIGHT SYNC
    const futuristicColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b'];
    const selectedGlow = futuristicColors[Math.floor(Math.random() * futuristicColors.length)];
    document.getElementById('ambilight').style.setProperty('--glow-color', selectedGlow);

    document.getElementById('player').src=`https://www.youtube.com/embed/${id}?autoplay=1`; 
    document.getElementById('theater').style.display='flex'; 
    
    // Mark Progress
    db.progress[`${selCls}-${selSub}-${selCh}-${title}`]=true; 
    localStorage.setItem('edrise_v5', JSON.stringify(db)); 
}

function closeTheater() { 
    document.getElementById('theater').style.display='none'; 
    document.getElementById('player').src=''; 
}

// --- RENDERING ENGINE ---
function renderAll() {
    const containers = document.querySelectorAll('.content-body');
    const content = genHTML();
    containers.forEach(c => c.innerHTML = content);
    lucide.createIcons();
    
    const isL = (view === 'landing');
    document.body.classList.toggle('landing-mode', isL);
    document.getElementById('main-sidebar').classList.toggle('hidden', isL);
    
    // Theme Visibility Adjustments
    const isLight = document.body.classList.contains('show-light');
    const logoT = document.querySelector('.logo-text');
    const logoS = document.querySelector('.logo-svg');
    if(logoT) logoT.style.color = isLight ? 'black' : 'white';
    if(logoS) logoS.style.color = isLight ? 'black' : 'white';
}

function genHTML() {
    if (view === 'landing') {
        return `<section class="h-screen flex flex-col items-center justify-center text-center">
            <h1 class="text-9xl font-black mb-8 tracking-tighter">EDRISE</h1>
            <button onclick="navigateAll('class-page')" class="px-16 py-6 active-glow rounded-full font-black text-xl">GET STARTED</button>
        </section>`;
    }
    if (view === 'class-page') {
        return `<div class="grid grid-cols-4 gap-8 justify-items-center">
            ${[9,10,11,12].map(n => `<button onclick="handleClsClick(this, ${n})" class="glass h-80 w-64 rounded-[4rem] text-7xl font-black glow-hover">${n}</button>`).join('')}
        </div>`;
    }
    if (view === 'dashboard') {
        const subs = Object.keys(syllabus[selCls]);
        return `<div class="pb-20"><h2 class="text-7xl font-black mb-16">Class ${selCls}</h2><div class="grid grid-cols-2 gap-8">
            ${subs.map(s => `<div onclick="handleSubClick(this, '${s}')" class="glass p-16 rounded-[5rem] cursor-pointer glow-hover"><h3 class="text-4xl font-black mb-2">${s}</h3><p class="text-xs opacity-30 font-bold uppercase tracking-widest">Access Hub</p></div>`).join('')}
        </div></div>`;
    }
    if (view === 'chapters-list') {
        return `<div class="pb-20"><div class="flex justify-between items-center mb-16"><h2 class="text-6xl font-black">${selSub}</h2><button onclick="navigateAll('dashboard')" class="glass px-10 py-4 rounded-2xl font-bold">BACK</button></div>
        <div class="grid grid-cols-2 gap-6">${syllabus[selCls][selSub].map((ch, i) => `<div onclick="handleChClick(this, '${ch}')" class="glass p-10 rounded-[2.5rem] cursor-pointer glow-hover flex justify-between items-center"><span class="text-2xl font-bold">${i+1}. ${ch}</span><i data-lucide="chevron-right"></i></div>`).join('')}</div></div>`;
    }
    if (view === 'content') {
        const items = db.resources[`${selCls}-${selSub}-${selCh}`] || [];
        return `<div class="pb-20"><div class="flex justify-between items-center mb-16"><h2 class="text-5xl font-black">${selCh}</h2><button onclick="navigateAll('chapters-list')" class="glass px-10 py-4 rounded-2xl font-bold">CHAPTERS</button></div>
        <div class="grid grid-cols-3 gap-8">${items.length ? items.map(v => `<div onclick="openTheater('${v.url}', '${v.type}', '${v.title}')" class="glass p-6 rounded-[3.5rem] cursor-pointer glow-hover"><div class="aspect-video bg-black rounded-[2.5rem] mb-6 overflow-hidden relative shadow-2xl">${v.type === 'video' ? `<img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" class="w-full h-full object-cover opacity-60">` : `<div class="w-full h-full flex items-center justify-center bg-blue-500/10"><i data-lucide="file-text" class="text-blue-500 w-10 h-10"></i></div>`}<div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition"><i data-lucide="${v.type==='video'?'play':'download'}"></i></div></div><p class="font-bold px-3 truncate">${v.title}</p></div>`).join('') : '<p class="opacity-20 italic text-xl p-10">Waiting for instructions...</p>'}</div></div>`;
    }
}

// --- SEARCH & ANALYTICS ---
function toggleSearch(e) { 
    const s = document.getElementById('search-palette'); 
    s.style.display = (s.style.display === 'block') ? 'none' : 'block'; 
    if(s.style.display==='block') document.getElementById('global-search-input').focus(); 
}

function runGlobalSearch() {
    const q = document.getElementById('global-search-input').value.toLowerCase();
    const res = document.getElementById('search-results'); 
    res.innerHTML = ''; 
    if(q.length < 2) return;
    Object.keys(db.resources).forEach(key => {
        db.resources[key].forEach(item => {
            if(item.title.toLowerCase().includes(q) || key.toLowerCase().includes(q)) {
                const parts = key.split('-');
                res.innerHTML += `<div onclick="selSearch('${parts[0]}','${parts[1]}','${parts[2]}')" class="p-6 glass rounded-[2rem] cursor-pointer hover:bg-blue-600/20 transition"><p class="font-bold text-lg">${item.title}</p><p class="text-[10px] opacity-40 uppercase tracking-widest">${parts[1]} | ${parts[2]}</p></div>`;
            }
        });
    });
}
function selSearch(c, s, ch) { toggleSearch(); selCls=c; selSub=s; selCh=ch; view='content'; renderAll(); }

function toggleProgress() { 
    const m = document.getElementById('progress-modal'); 
    const isVis = m.style.display === 'block'; 
    m.style.display = isVis ? 'none' : 'block'; 
    if(!isVis) calculateProgress(); 
}

function calculateProgress() {
    let total = 0, completed = 0;
    Object.keys(db.resources).forEach(key => { db.resources[key].forEach(item => { total++; if(db.progress[`${key}-${item.title}`]) completed++; }); });
    const percent = total ? Math.round((completed/total)*100) : 0;
    document.getElementById('progress-stats').innerHTML = `<div class="glass p-10 rounded-[2.5rem]"><p class="opacity-50 mb-2">Modules</p><p class="text-5xl font-black">${total}</p></div><div class="glass p-10 rounded-[2.5rem]"><p class="opacity-50 mb-2">Sync Level</p><p class="text-5xl font-black text-blue-500">${percent}%</p></div>`;
}

// --- ADMIN PORTAL ---
function handleAdminTrigger() { 
    if(prompt("System Override Code:") === "DEEPU@2008") document.getElementById('admin-panel').classList.remove('hidden'); 
}
function closeAdmin() { document.getElementById('admin-panel').classList.add('hidden'); }
function upSub() { const c = document.getElementById('adm-cls').value, s = document.getElementById('adm-sub'); s.innerHTML = '<option value="">Sub</option>'; if(c) Object.keys(syllabus[c]).forEach(k => s.innerHTML += `<option value="${k}">${k}</option>`); }
function upCh() { const c = document.getElementById('adm-cls').value, s = document.getElementById('adm-sub').value, ch = document.getElementById('adm-ch'); ch.innerHTML = '<option value="">Ch</option>'; if(c && s) syllabus[c][s].forEach(k => ch.innerHTML += `<option value="${k}">${k}</option>`); }

function saveRes() {
    const c = document.getElementById('adm-cls').value, s = document.getElementById('adm-sub').value, ch = document.getElementById('adm-ch').value, u = document.getElementById('res-url').value, t = document.getElementById('res-type').value, title = document.getElementById('res-title').value;
    const key = `${c}-${s}-${ch}`; if(!db.resources[key]) db.resources[key] = [];
    db.resources[key].push({ title, url: u, id: getYT(u), type: t });
    localStorage.setItem('edrise_v5', JSON.stringify(db));
    document.getElementById('res-url').value = ''; document.getElementById('res-title').value = '';
    alert("Resource Synced to Core!"); renderAll();
}

// --- BOOTSTRAP ---
function handleClsClick(el, n) { el.classList.add('active-glow'); setTimeout(() => { selCls = n; view = 'dashboard'; renderAll(); }, 500); }
function handleSubClick(el, s) { el.classList.add('active-glow'); setTimeout(() => { selSub = s; view = 'chapters-list'; renderAll(); }, 500); }
function handleChClick(el, ch) { el.classList.add('active-glow'); setTimeout(() => { selCh = ch; view = 'content'; renderAll(); }, 500); }
function navigateAll(id) { view = id; renderAll(); }

window.addEventListener('load', renderAll);
renderAll();
