import { useEffect, useRef, useState } from 'react';
export const STATUSES = ['Open', 'In Progress', 'Resolved'];
export const PRIORITIES = ['High', 'Medium', 'Low'];
export const CATEGORIES = ['Bug', 'Feature', 'Improvement'];
export const SC = { Open: '#f2c94c', 'In Progress': '#7c83f0', Resolved: '#4cb782' };
export const PC = { High: '#eb5757', Medium: '#f2994a', Low: '#8a8f98' };
export const iid = (i) => String(i._id || i.id);
export const ago = (d) => {
  const m = Math.max(0, (Date.now() - new Date(d)) / 6e4);
  if (m < 60) return `${Math.floor(m) || 1}m`;
  if (m < 1440) return `${Math.floor(m / 60)}h`;
  return `${Math.floor(m / 1440)}d`;
};
export function StatusIcon({ s, size = 14 }) {
  const c = SC[s] || '#888';
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke={c} strokeWidth="1.5" strokeDasharray={s === 'Open' ? '2.2 2' : 'none'} fill={s === 'Resolved' ? c : 'none'} />
      {s === 'In Progress' && <path d="M7 3.5a3.5 3.5 0 0 1 0 7z" fill={c} />}
      {s === 'Resolved' && <path d="M4.5 7.2l1.7 1.7 3.3-3.4" stroke="#08090a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
export function PriorityIcon({ p }) {
  const n = { High: 3, Medium: 2, Low: 1 }[p] || 0;
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      {[0, 1, 2].map((k) => (
        <rect key={k} x={2 + k * 4} y={9 - k * 3} width="2.4" height={3 + k * 3} rx=".6" fill={k < n ? PC[p] : '#3a3c41'} />
      ))}
    </svg>
  );
}
/* Small dropdown used for inline status / priority edits */
export function Pick({ value, options, icon, onChange, label }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const h = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  return (
    <span className="pick" ref={ref}>
      <button type="button" className="pick-btn" aria-label={`${label}: ${value}`} title={`${label}: ${value}`}
        onClick={(e) => { e.stopPropagation(); setUp(window.innerHeight - e.currentTarget.getBoundingClientRect().bottom < 170); setOpen(!open); }}>{icon(value)}</button>
      {open && (
        <ul className={`pick-menu ${up ? 'up' : ''}`} role="listbox">
          {options.map((o) => (
            <li key={o}><button type="button" className={o === value ? 'sel' : ''}
              onClick={(e) => { e.stopPropagation(); setOpen(false); o !== value && onChange(o); }}>{icon(o)}{o}</button></li>
          ))}
        </ul>
      )}
    </span>
  );
}