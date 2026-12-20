import { STATUSES, SC, StatusIcon, PriorityIcon, iid, ago } from '../utils.jsx';

const DAY = 864e5;
const WIN = 30;

export function Overview({ issues, nums, onEdit }) {
  const now = Date.now();
  const T = issues.length;
  const by = (s) => issues.filter((i) => i.status === s).length;
  const pct = (n) => (T ? Math.round((n / T) * 100) : 0);
  const done = issues.filter((i) => i.status === 'Resolved');
  const inLast = (d, from, to) => { const a = now - new Date(d); return a >= from * DAY && a < to * DAY; };
  const newWeek = issues.filter((i) => inLast(i.createdAt, 0, 7)).length;
  const r7 = done.filter((i) => inLast(i.updatedAt, 0, 7)).length;
  const rPrev = done.filter((i) => inLast(i.updatedAt, 7, 14)).length;
  const avg = done.length ? done.reduce((s, i) => s + (new Date(i.updatedAt) - new Date(i.createdAt)), 0) / done.length / DAY : null;

  const bucket = (list, key) => {
    const out = Array(WIN).fill(0);
    list.forEach((i) => { const k = WIN - 1 - Math.floor((now - new Date(i[key])) / DAY); if (k >= 0 && k < WIN) out[k] += 1; });
    return out;
  };
  const created = bucket(issues, 'createdAt');
  const resolved = bucket(done, 'updatedAt');
  const max = Math.max(1, ...created, ...resolved);
  const pts = (a) => a.map((v, k) => `${(k / (WIN - 1)) * 600},${170 - (v / max) * 150}`);
  const line = (a) => `M${pts(a).join('L')}`;
  const attention = issues.filter((i) => i.priority === 'High' && i.status !== 'Resolved').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
  const start = new Date(now - (WIN - 1) * DAY).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const delta = r7 - rPrev;

  return (
    <div className="ov">
      <div><h1>Overview</h1><p className="muted">Last 30 days across all issues.</p></div>
      <div className="kp">
        <div className="k"><span className="muted">Open issues</span><strong>{by('Open')}</strong><em>{newWeek} created this week</em></div>
        <div className="k"><span className="muted">In progress</span><strong>{by('In Progress')}</strong><em>Currently being worked on</em></div>
        <div className="k"><span className="muted">Resolved this week</span><strong>{r7}</strong><em className={delta >= 0 ? 'up' : ''}>{delta >= 0 ? '+' : ''}{delta} vs last week</em></div>
        <div className="k"><span className="muted">Avg. time to resolve</span><strong>{avg == null ? '–' : `${avg.toFixed(1)}d`}</strong><em>{done.length} resolved in total</em></div>
      </div>
      <div className="g">
        <div className="cd">
          <div className="ch">Issue activity<span className="lg"><span><i style={{ background: 'var(--brand-primary)' }} />Created</span><span><i style={{ background: SC.Resolved }} />Resolved</span></span></div>
          <div className="bd">
            <svg viewBox="0 0 600 190" width="100%" style={{ display: 'block' }} role="img" aria-label="Created and resolved issues over the last 30 days">
              <g style={{ stroke: 'var(--border-subtle)' }}><path d="M0 20H600M0 70H600M0 120H600M0 170H600" /></g>
              <path d={`${line(created)}L600,170L0,170Z`} style={{ fill: 'var(--brand-primary)', fillOpacity: 0.12 }} />
              <path d={line(created)} fill="none" strokeWidth="2" style={{ stroke: 'var(--brand-primary)' }} />
              <path d={line(resolved)} fill="none" strokeWidth="2" stroke={SC.Resolved} />
            </svg>
            <div className="axis"><span>{start}</span><span>Today</span></div>
          </div>
        </div>
        <div className="cd">
          <div className="ch">By status<span>{T} total</span></div>
          <div className="bd">
            <div className="seg-bar">{STATUSES.map((s) => <i key={s} style={{ flex: by(s), background: SC[s] }} />)}{!T && <i style={{ flex: 1 }} />}</div>
            {STATUSES.map((s) => <div className="line" key={s}><StatusIcon s={s} /><span>{s}</span><span className="muted">{pct(by(s))}%</span><b>{by(s)}</b></div>)}
          </div>
        </div>
      </div>
      <div className="cd">
        <div className="ch">Needs attention<span>High priority, unresolved</span></div>
        {attention.length === 0 && <p className="muted" style={{ padding: '16px 18px' }}>Nothing urgent right now.</p>}
        {attention.map((i) => (
          <div className="row" key={iid(i)} onClick={() => onEdit(i)}>
            <PriorityIcon p={i.priority} /><span className="key">BT-{nums[iid(i)]}</span><StatusIcon s={i.status} />
            <span className="row-title">{i.title}</span>
            <span className={`tag tag-${(i.category || '').toLowerCase()}`}>{i.category}</span>
            <span className="muted row-date">{ago(i.createdAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
