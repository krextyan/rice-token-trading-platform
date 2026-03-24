import { LEADERBOARD_DATA } from "../constants";

export default function Leaderboard({ transactions }) {
  const myPoints = Math.floor(transactions.reduce((s,t)=>s+t.tokens,0)/10);
  const allUsers = [...LEADERBOARD_DATA, { rank: 8, name: "You", tokens: transactions.reduce((s,t)=>s+t.tokens,0), points: myPoints, trades: transactions.length, badge: "⭐ You", isMe: true }]
    .sort((a,b)=>b.tokens-a.tokens).map((u,i)=>({...u,rank:i+1}));

  const rankStyle = (r) => r===1?"top1":r===2?"top2":r===3?"top3":"";
  const rankIcon = (r) => r===1?"🥇":r===2?"🥈":r===3?"🥉":`#${r}`;

  return (
    <div className="content">
      <div className="stats-grid" style={{gridTemplateColumns:"1fr 1fr 1fr",marginBottom:20}}>
        {allUsers.slice(0,3).map((u,i)=>(
          <div key={u.name} className="card" style={{textAlign:"center",padding:"28px 20px",borderColor:i===0?"rgba(255,181,71,0.3)":i===1?"rgba(200,200,200,0.2)":"rgba(180,100,50,0.2)"}}>
            <div style={{fontSize:40,marginBottom:8}}>{i===0?"🥇":i===1?"🥈":"🥉"}</div>
            <div style={{fontSize:15,fontWeight:800,marginBottom:4}}>{u.name}</div>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:10}}>{u.badge}</div>
            <div style={{fontSize:22,fontWeight:800,color:"var(--green)"}}>{u.tokens.toLocaleString()}</div>
            <div style={{fontSize:12,color:"var(--amber)",fontWeight:700,marginTop:6}}>{u.points.toLocaleString()} pts</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="section-title">Full Leaderboard</div>
        {allUsers.map(u=>(
          <div key={u.name} className={`lb-row ${rankStyle(u.rank)} ${u.isMe?"me":""}`}>
            <div className="lb-rank">{rankIcon(u.rank)}</div>
            <div style={{flex:1}}>
              <div className="lb-name">{u.name} {u.isMe && <span className="badge badge-green" style={{fontSize:8}}>YOU</span>}</div>
              <div className="lb-badge">{u.badge} · {u.trades} trades</div>
            </div>
            <div className="lb-tokens">{u.tokens.toLocaleString()} 🌾</div>
          </div>
        ))}
      </div>
    </div>
  );
}