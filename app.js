
let jobs = JSON.parse(localStorage.getItem('jobhive') || '[]');
const save = () => localStorage.setItem('jobhive', JSON.stringify(jobs));
const $ = id => document.getElementById(id);
function badge(status) {
  const colors = { Applied:'#2563eb', Screen:'#7c3aed', Interview:'#f59e0b', Offer:'#10b981', Rejected:'#ef4444' };
  return `<span style="background:${colors[status]||'#6b7280'};color:white;padding:2px 8px;border-radius:12px;font-size:.75rem">${status}</span>`;
}
function render() {
  const wrap = $('jobs'); wrap.innerHTML = '';
  jobs.forEach((j,i) => {
    const div = document.createElement('div'); div.className='card';
    div.innerHTML = `<b>${j.company}</b> — ${j.role} ${badge(j.status)} <button data-i="${i}" class="danger">Delete</button>`;
    div.querySelector('button').onclick = () => { jobs.splice(i,1); save(); render(); };
    wrap.appendChild(div);
  });
  $('count').textContent = `(${jobs.length})`;
}
$('jobForm').addEventListener('submit', e => {
  e.preventDefault();
  jobs.push({ company: $('company').value, role: $('role').value, status: $('status').value, date: Date.now() });
  save(); render(); $('company').value=''; $('role').value='';
});
render();
