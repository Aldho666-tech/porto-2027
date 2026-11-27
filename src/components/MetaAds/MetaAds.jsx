import { motion } from 'motion/react';
import { Meta } from '../Icons';

// ---------- helpers ----------
export function metaTotals(campaigns) {
  const sum = (k) => campaigns.reduce((a, c) => a + c[k], 0);
  const views = sum('views');
  const viewers = sum('viewers');
  const chats = sum('chats');
  const spend = sum('spend');
  return { views, viewers, chats, spend, costPerChat: chats ? spend / chats : 0 };
}

export const fmtK = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1e5) return `${Math.round(n / 1e3)}K`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
};

export const fmtRp = (n) => {
  if (n >= 1e6) return `Rp${(n / 1e6).toFixed(1).replace('.', ',')}jt`;
  if (n >= 1e3) return `Rp${(n / 1e3).toFixed(1).replace('.', ',').replace(/,0$/, '')}rb`;
  return `Rp${Math.round(n)}`;
};

export const fmtNum = (n) => n.toLocaleString('id-ID');

// ---------- card visual (dipakai di card & pop-up) ----------
export default function MetaAdsVisual({ data, client }) {
  const t = metaTotals(data.campaigns);
  const max = Math.max(...data.campaigns.map((c) => c.views));

  return (
    <div className="meta-vis">
      <div className="meta-in">
      <div className="meta-top">
        <span className="meta-badge">
          <Meta width={14} height={14} /> Meta Ads
        </span>
        <span className="meta-obj">{data.objective}</span>
      </div>

      <div className="meta-hero">
        <b>{fmtK(t.views)}</b>
        <span>
          Views · {data.campaigns.length} {data.campaigns.length === 1 ? 'campaign' : 'campaigns'}
        </span>
      </div>

      <div className="meta-grid">
        <div>
          <b>{fmtK(t.viewers)}</b>
          <span>Viewers</span>
        </div>
        <div>
          <b>{fmtNum(t.chats)}</b>
          <span>Conversations</span>
        </div>
        <div>
          <b>{fmtRp(t.spend)}</b>
          <span>Ad spend</span>
        </div>
        <div>
          <b>{fmtRp(t.costPerChat)}</b>
          <span>Cost / chat</span>
        </div>
      </div>

      <div className="meta-bars" aria-hidden="true">
        {data.campaigns.map((c, i) => (
          <motion.span
            key={c.name}
            style={{ height: `${Math.max(8, (c.views / max) * 100)}%` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>

      <p className="meta-client">{client}</p>
      </div>
    </div>
  );
}

// ---------- tabel kampanye + bukti screenshot (di pop-up) ----------
export function MetaAdsDetail({ data }) {
  return (
    <div className="meta-detail">
      <div className="meta-table">
        {data.campaigns.map((c) => (
          <div className="meta-row" key={c.name}>
            <div className="meta-row-name">
              <b>{c.name}</b>
              <small>
                {c.date} · {c.status}
              </small>
            </div>
            <div>
              <b>{fmtK(c.views)}</b>
              <small>views</small>
            </div>
            <div>
              <b>{c.chats}</b>
              <small>chats</small>
            </div>
            <div>
              <b>{fmtRp(c.spend)}</b>
              <small>spend</small>
            </div>
          </div>
        ))}
      </div>

      {data.screenshots?.length > 0 && (
        <div className="meta-shots">
          <p className="label">Ads Manager screenshots</p>
          {data.screenshots.map((src) => (
            <a key={src} href={src} target="_blank" rel="noreferrer">
              <img src={src} alt="Meta Ads Manager results" loading="lazy" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
