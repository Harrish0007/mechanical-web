const tools = [
  { name: 'Notion AI', category: 'Productivity', score: '4.8', reviews: '2.4k', price: 'From $8 / mo', description: 'Your workspace, with a little more momentum.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80' },
  { name: 'Perplexity', category: 'Research', score: '4.9', reviews: '1.8k', price: 'Free plan', description: 'Research with sources, not rabbit holes.', image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80' },
  { name: 'Descript', category: 'Video', score: '4.7', reviews: '940', price: 'From $12 / mo', description: 'Edit video by editing the words.', image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Arc Max', category: 'Productivity', score: '4.6', reviews: '720', price: 'Free', description: 'A calmer, cleverer way to browse.', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80' },
  { name: 'Grammarly', category: 'Writing', score: '4.5', reviews: '3.1k', price: 'From $12 / mo', description: 'Say what you mean, a little better.', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Midjourney', category: 'Design', score: '4.8', reviews: '2.9k', price: 'From $10 / mo', description: 'Turn the almost-imagined into something real.', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80' },
  { name: 'Jasper', category: 'Marketing', score: '4.4', reviews: '860', price: 'From $39 / mo', description: 'A thoughtful co-pilot for your brand voice.', image: 'https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&w=800&q=80' },
  { name: 'Runway', category: 'Video', score: '4.6', reviews: '1.2k', price: 'From $12 / mo', description: 'A new palette for moving images.', image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=800&q=80' },
  { name: 'Otter', category: 'Research', score: '4.3', reviews: '650', price: 'From $8.33 / mo', description: 'Meetings in. Clear next steps out.', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80' }
];
const grid = document.querySelector('#toolGrid');
const search = document.querySelector('#searchInput');
const empty = document.querySelector('#emptyState');
let activeCategory = 'All';
let sortMode = 'Featured';
const saved = new Set();

function render() {
  const query = search.value.toLowerCase().trim();
  const filtered = tools.filter(tool => (activeCategory === 'All' || tool.category === activeCategory) && `${tool.name} ${tool.category} ${tool.description}`.toLowerCase().includes(query));
  if (sortMode === 'Rating') filtered.sort((a, b) => Number(b.score) - Number(a.score));
  if (sortMode === 'Price') filtered.sort((a, b) => a.price.localeCompare(b.price));
  empty.hidden = filtered.length > 0;
  grid.innerHTML = filtered.map((tool, index) => `<article class="tool-card" data-name="${tool.name}" style="animation-delay:${index * 50}ms"><div class="tool-image"><img src="${tool.image}" alt="${tool.name} workspace" loading="lazy"><span class="tool-category">${tool.category}</span><button class="save-button ${saved.has(tool.name) ? 'saved' : ''}" data-save="${tool.name}" aria-label="Save ${tool.name}">${saved.has(tool.name) ? '♥' : '♡'}</button></div><div class="tool-body"><div class="tool-top"><strong class="tool-name">${tool.name}</strong><span class="tool-score"><span class="star">★</span> ${tool.score}</span></div><p class="tool-description">${tool.description}</p><div class="tool-footer"><span>${tool.reviews} reviews</span><span class="price">${tool.price}</span></div></div></article>`).join('');
}
function openDrawer(tool) {
  document.querySelector('#drawerContent').innerHTML = `<img class="drawer-image" src="${tool.image}" alt="${tool.name} workspace"><span class="tag">${tool.category.toUpperCase()} / EDITOR'S PICK</span><h2>${tool.name}</h2><div class="big-score"><span class="star">★</span> ${tool.score} <small>${tool.reviews} reviews</small></div><p>${tool.description} This is one of the tools our editors return to when the work needs a little more range and a lot less friction.</p><div class="tool-footer"><span>Pricing</span><span class="price">${tool.price}</span></div>`;
  document.querySelector('#drawer').classList.add('open'); document.querySelector('#backdrop').classList.add('open'); document.querySelector('#drawer').setAttribute('aria-hidden', 'false');
}
function closeDrawer() { document.querySelector('#drawer').classList.remove('open'); document.querySelector('#backdrop').classList.remove('open'); document.querySelector('#drawer').setAttribute('aria-hidden', 'true'); }
grid.addEventListener('click', event => { const save = event.target.closest('[data-save]'); if (save) { event.stopPropagation(); const name = save.dataset.save; saved.has(name) ? saved.delete(name) : saved.add(name); document.querySelector('#savedCount').textContent = saved.size; render(); return; } const card = event.target.closest('.tool-card'); if (card) openDrawer(tools.find(tool => tool.name === card.dataset.name)); });
document.querySelector('#categoryRow').addEventListener('click', event => { const button = event.target.closest('[data-category]'); if (!button) return; activeCategory = button.dataset.category; document.querySelectorAll('.category').forEach(item => item.classList.toggle('active', item === button)); render(); });
search.addEventListener('input', render); document.querySelector('#closeDrawer').addEventListener('click', closeDrawer); document.querySelector('#backdrop').addEventListener('click', closeDrawer); document.querySelector('#sortButton').addEventListener('click', () => { sortMode = sortMode === 'Featured' ? 'Rating' : sortMode === 'Rating' ? 'Price' : 'Featured'; document.querySelector('#sortButton').innerHTML = `Sort: ${sortMode} <span>⌄</span>`; render(); }); document.querySelector('#loadMore').addEventListener('click', event => { event.currentTarget.textContent = 'You’re all caught up'; event.currentTarget.disabled = true; }); document.querySelector('#savedNav').addEventListener('click', () => { search.value = ''; activeCategory = 'All'; document.querySelectorAll('.category').forEach(item => item.classList.toggle('active', item.dataset.category === 'All')); render(); grid.scrollIntoView({ behavior: 'smooth' }); });
document.addEventListener('keydown', event => { if (event.key === '/' && document.activeElement !== search) { event.preventDefault(); search.focus(); } if (event.key === 'Escape') closeDrawer(); });
render();
