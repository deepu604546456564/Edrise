let db = JSON.parse(localStorage.getItem('edrise_v5')) || { resources: {}, progress: {} };
let view = 'landing', selCls = null, selSub = null, selCh = null;

function togglePeepHole() { document.body.classList.toggle('show-light'); renderAll(); }

const syllabus = {
    9: { 'Maths': ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations', 'Lines and Angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Heron\'s Formula', 'Surface Areas', 'Statistics'], 'Science': ['Matter', 'Purity', 'Atoms', 'Structure', 'Cell', 'Tissues', 'Motion', 'Force', 'Gravitation', 'Work', 'Sound', 'Food'], 'SST': ['French Revolution', 'Socialism', 'Nazism', 'Physical India', 'Drainage', 'Climate', 'Democracy', 'Design', 'Politics', 'Poverty'], 'English': ['Fun They Had', 'Sound of Music', 'Little Girl', 'Beautiful Mind', 'Snake', 'Childhood', 'Top', 'Kathmandu'] },
    10: { 'Maths': ['Real Numbers', 'Polynomials', 'Linear Eq', 'Quadratic', 'AP', 'Triangles', 'Coordinate', 'Trigonometry', 'App Trig', 'Circles', 'Areas', 'Volumes', 'Stats', 'Prob'], 'Science': ['Chemical Reactions', 'Acids', 'Metals', 'Carbon', 'Life Processes', 'Control', 'Reproduce', 'Heredity', 'Light', 'Human Eye', 'Electricity', 'Magnetic', 'Environment'], 'SST': ['Nationalism Europe', 'Nationalism India', 'Global World', 'Print', 'Resources', 'Forest', 'Water', 'Agriculture', 'Power', 'Federalism', 'Outcome', 'Development', 'Sectors'], 'English': ['Letter to God', 'Mandela', 'Flying', 'Anne Frank', 'India', 'Bus', 'Benares', 'Proposal'] },
    11: { 'Physics': ['Units', 'Motion Line', 'Motion Plane', 'Laws', 'Energy', 'Particles', 'Gravitation', 'Solids', 'Fluids', 'Thermo', 'Kinetic', 'Oscillations', 'Waves'], 'Chemistry': ['Concepts', 'Atom', 'Elements', 'Bonding', 'Thermo', 'Equilibrium', 'Redox', 'Organic', 'Hydrocarbons'], 'Maths': ['Sets', 'Functions', 'Trig', 'Complex', 'Linear', 'P&C', 'Binomial', 'Series', 'Lines', 'Conics', '3D', 'Limits', 'Stats', 'Prob'], 'English': ['Lady', 'Not Afraid', 'Tut', 'Adventure', 'Silk Road', 'Top', 'Father'] },
    12: { 'Physics': ['Charges', 'Potential', 'Current', 'Magnetism', 'Matter', 'Induction', 'AC', 'Waves', 'Ray Optics', 'Wave Optics', 'Dual', 'Atoms', 'Nuclei', 'Semiconductors'], 'Chemistry': ['Solutions', 'Electro', 'Kinetics', 'd&f Block', 'Coordination', 'Haloalkanes', 'Alcohols', 'Aldehydes', 'Amines', 'Biomolecules'], 'Maths': ['Functions', 'Inv Trig', 'Matrices', 'Det', 'Diff', 'App Diff', 'Integrals', 'App Int', 'Diff Eq', 'Vectors', '3D', 'LPP', 'Prob'], 'English': ['Last Lesson', 'Spring', 'Water', 'Rattrap', 'Indigo', 'Pancakes', 'Interview', 'Going Places', 'Sixty-six', 'Beauty'] }
};

// --- CORE UTILS ---
function getYT(u) { return u.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|live|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i)?.[1]; }

function openTheater(u, t, title) { 
    if(t==='note') return window.open(u,'_blank'); 
    const id = getYT(u); 
    document.getElementById('player').src=`https://www.youtube.com/embed/${id}?autoplay=1`; 
    document.getElementById('theater').style.display='flex'; 
    db.progress[`${selCls}-${selSub}-${selCh}-${title}`]=true; 
    localStorage.setItem('edrise_v5', JSON.stringify(db)); 
}
function closeTheater() { document.getElementById('theater').style.display='none'; document.getElementById('player').src=''; }

function renderAll() {
    const containers = document.querySelectorAll('.content-body');
    const content = genHTML();
    containers.forEach(c => c.innerHTML = content);
    lucide.createIcons();
    const isL = view === 'landing';
    document.body.classList.toggle('landing-mode', isL);
    document.getElementById('main-sidebar').classList.toggle('hidden', isL);
    
    const isLight = document.body.classList.contains('show-light');
    document.querySelector('.logo-text').style.color = isLight ? 'black' : 'white';
    document.querySelector('.logo-svg').style.color = isLight ? 'black' : 'white';
}

function genHTML() {
    if (view === 'landing') return `<section class="h-screen flex flex-col items-center justify-center text-center"><h1 class="text-9xl font-black mb-8">EDRISE</h1><button onclick="navigateAll('class-page')" class="px-16 py-6 active-glow rounded-full font-black">GET STARTED</button></section>`;
    if (view === 'class-page') return `<div class="grid grid-cols-4 gap-8 justify-items-center">${[9,10,11,12].map(n => `<button onclick="handleClsClick(this, ${n})" class="glass h-80 w-64 rounded-[4rem] text-7xl font-black glow-hover">${n}</button>`).join('')}</div>`;
    if (view === 'dashboard') {
        const subs = Object.keys(syllabus[selCls]);
        return `<div class="pb-20"><h2 class="text-7xl font-black mb-16">Class ${selCls}</h2><div class="grid grid-cols-2 gap-8">${subs.map(s => `<div onclick="handleSubClick(this, '${s}')" class="glass p-14 rounded-[5rem] cursor-pointer glow-hover"><h3 class="text-4xl font-black mb-2">${s}</h3><p class="text-xs opacity-30 font-bold uppercase tracking-widest">Launch Module</p></div>`).join('')}</div></div>`;
    }
    if (view === 'chapters-list') return `<div class="pb-20"><div class="flex justify-between items-center mb-16"><h2 class="text-6xl font-black">${selSub}</h2><button onclick="navigateAll('dashboard')" class="glass px-10 py-4 rounded-2xl font-bold">BACK</button></div><div class="grid grid-cols-2 gap-6">${syllabus[selCls][selSub].map((ch, i) => `<div onclick="handleChClick(this, '${ch}')" class="glass p-8 rounded-[2.5rem] cursor-pointer glow-hover flex justify-between items-center"><span>${i+1}. ${ch}</span><i data-lucide="chevron-right"></i></div>`).join('')}</div></div>`;
    if (view === 'content') {
        const items = db.resources[`${selCls}-${selSub}-${selCh}`] || [];
        return `<div class="pb-20"><div class="flex justify-between items-center mb-16"><h2 class="text-5xl font-black">${selCh}</h2><button onclick="navigateAll('chapters-list')" class="glass px-10 py-4 rounded-2xl font-bold">CHAPTERS</button></div><div class="grid grid-cols-3 gap-8">${items.length ? items.map(v => `<div onclick="openTheater('${v.url}', '${v.type}', '${v.title}')" class="glass p-6 rounded-[3rem] cursor-pointer glow-hover"><div class="aspect-video bg-black rounded-[2rem] mb-4 overflow-hidden relative shadow-2xl">${v.type === 'video' ? `<img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" class="w-full h-full object-cover opacity-70">` : `<div class="w-full h-full flex items-center justify-center bg-blue-500/10"><i data-lucide="file-text" class="text-blue-500"></i></div>`}<div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40"><i data-lucide="${v.type==='video'?'play':'download'}"></i></div></div><p class="font-bold px-2 truncate">${v.title}</p></div>`).join('') : '<p class="opacity-20 italic">No resources yet.</p>'}</div></div>`;
    }
}

// --- ADMIN HANDLERS (BULK SAVE FIX) ---
function saveRes() {
    const c = document.getElementById('adm-cls').value, 
          s = document.getElementById('adm-sub').value, 
          ch = document.getElementById('adm-ch').value, 
          u = document.getElementById('res-url').value, 
          t = document.getElementById('res-type').value, 
          title = document.getElementById('res-title').value;

    if(!c || !s || !ch || !u || !title) return alert("Fill all info!");
    
    const key = `${c}-${s}-${ch}`; 
    if(!db.resources[key]) db.resources[key] = [];
    db.resources[key].push({ title, url: u, id: getYT(u), type: t });
    
    localStorage.setItem('edrise_v5', JSON.stringify(db));
    
    // Clear only inputs, keep dropdowns and modal open
    document.getElementById('res-url').value = '';
    document.getElementById('res-title').value = '';
    
    alert("Resource Deployed!");
    renderAll(); 
}

function handleClsClick(el, n) { el.classList.add('active-glow'); setTimeout(() => { selCls = n; view = 'dashboard'; renderAll(); }, 500); }
function handleSubClick(el, s) { el.classList.add('active-glow'); setTimeout(() => { selSub = s; view = 'chapters-list'; renderAll(); }, 500); }
function handleChClick(el, ch) { el.classList.add('active-glow'); setTimeout(() => { selCh = ch; view = 'content'; renderAll(); }, 500); }
function navigateAll(id) { view = id; renderAll(); }
function handleAdminTrigger() { if(prompt("Elite Access:") === "DEEPU@2008") document.getElementById('admin-panel').classList.remove('hidden'); }
function closeAdmin() { document.getElementById('admin-panel').classList.add('hidden'); }
function upSub() { const c = document.getElementById('adm-cls').value, s = document.getElementById('adm-sub'); s.innerHTML = '<option value="">Sub</option>'; if(c) Object.keys(syllabus[c]).forEach(k => s.innerHTML += `<option value="${k}">${k}</option>`); }
function upCh() { const c = document.getElementById('adm-cls').value, s = document.getElementById('adm-sub').value, ch = document.getElementById('adm-ch'); ch.innerHTML = '<option value="">Ch</option>'; if(c && s) syllabus[c][s].forEach(k => ch.innerHTML += `<option value="${k}">${k}</option>`); }
function toggleSearch(e) { const s = document.getElementById('search-palette'); s.style.display = (s.style.display === 'block') ? 'none' : 'block'; if(s.style.display==='block') document.getElementById('global-search-input').focus(); }
function toggleProgress() { const m = document.getElementById('progress-modal'); const isVis = m.style.display === 'block'; m.style.display = isVis ? 'none' : 'block'; if(!isVis) calculateProgress(); }
function calculateProgress() {
    let total = 0, completed = 0;
    Object.keys(db.resources).forEach(key => { db.resources[key].forEach(item => { total++; if(db.progress[`${key}-${item.title}`]) completed++; }); });
    document.getElementById('progress-stats').innerHTML = `<div class="glass p-8 rounded-3xl"><p class="opacity-50">Lessons</p><p class="text-4xl font-black">${total}</p></div><div class="glass p-8 rounded-3xl"><p class="opacity-50">Progress</p><p class="text-4xl font-black text-blue-500">${total?Math.round((completed/total)*100):0}%</p></div>`;
}

renderAll();
