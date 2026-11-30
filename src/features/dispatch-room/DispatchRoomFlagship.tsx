import { ArrowUpRight, ExternalLink } from 'lucide-react';
import './flagship.css';

const repo = 'https://github.com/matthewfreeman821/dispatch-room';
const demo = 'https://matthewfreeman821.github.io/dispatch-room/';

const stats = [
  { value: '30/30', label: 'deliveries served after optimizing. The dispatch-order baseline serves 29.' },
  { value: '381 min', label: 'fleet driving time for that plan, down from the baseline’s 687.' },
  { value: '2 planners', label: 'browser TypeScript and independent Java return identical plans on four shared scenarios.' },
];

const evidence = [
  { label: 'Algorithm & limits', path: 'README.md' },
  { label: 'PostgreSQL integration tests', path: 'server/src/test/java/dev/dispatchroom/ApiTest.java' },
  { label: 'Cross-language parity test', path: 'server/src/test/java/dev/dispatchroom/EngineTest.java' },
];

const routes = [
  { className: 'route-a', points: '185,180 130,120 70,60 150,40 185,180' },
  { className: 'route-b', points: '185,180 225,62 295,62 370,40 450,80 400,140 295,62 225,62 185,180' },
  { className: 'route-c', points: '185,180 228,300 298,300 380,230 470,200 450,300 360,330 298,300 228,300 185,180' },
  { className: 'route-d', points: '185,180 60,180 110,250 60,310 160,320 185,180' },
];

const stops = [
  [130, 120], [70, 60], [150, 40], [370, 40], [450, 80], [400, 140], [380, 230], [470, 200],
  [450, 300], [360, 330], [60, 180], [110, 250], [60, 310], [160, 320],
];

function RouteSchematic() {
  return <div className="flagship-visual">
    <div className="visual-top"><span>NORTHBANK / FICTIONAL NETWORK</span><span className="live-dot">REPLANNED</span></div>
    <svg viewBox="0 0 520 360" role="img" aria-labelledby="flagship-map-title">
      <title id="flagship-map-title">Schematic: four vehicle routes rerouted over two open crossings while the middle bridge is closed</title>
      <path className="river" d="M250 -10 C 232 90, 300 140, 262 230 S 250 330, 276 370"/>
      <g className="roads">
        <line x1="185" y1="180" x2="222" y2="180"/><line x1="300" y1="180" x2="400" y2="140"/><line x1="300" y1="180" x2="380" y2="230"/>
        <line x1="130" y1="120" x2="225" y2="62"/><line x1="110" y1="250" x2="228" y2="300"/><line x1="400" y1="140" x2="470" y2="200"/>
      </g>
      {routes.map((route, i) => <polyline key={route.className} className={`fleet-route ${route.className}`} style={{ animationDelay: `${0.25 + i * 0.35}s` }} points={route.points} pathLength={100}/>)}
      <g className="closed-road">
        <line x1="222" y1="180" x2="300" y2="180"/>
        <path d="M254 172 L270 188 M270 172 L254 188"/>
        <text x="261" y="206"><tspan x="261">MARKET BRIDGE</tspan><tspan x="261" dy="12">CLOSED</tspan></text>
      </g>
      {stops.map(([x, y]) => <circle key={`${x}-${y}`} className="stop" cx={x} cy={y} r="4.5"/>)}
      <rect className="depot" x="178" y="173" width="14" height="14"/>
      <text className="quarter" x="24" y="22">WEST QUARTER</text>
      <text className="quarter" x="496" y="22" textAnchor="end">EAST QUARTER</text>
    </svg>
    <div className="visual-bottom"><span>BRIDGE CLOSED / 30 OF 30 STILL SERVED</span><span>SCHEMATIC</span></div>
  </div>;
}

export default function DispatchRoomFlagship() {
  return <section id="flagship" className="flagship shell section-space" aria-labelledby="flagship-title">
    <div className="flagship-grid">
      <div className="flagship-copy">
        <span className="section-index">FEATURED BUILD / DISPATCHROOM</span>
        <h2 id="flagship-title">Close a road.<br/><em>Replan the fleet.</em></h2>
        <p className="flagship-lede">A logistics planner for four vehicles and 30 time-windowed deliveries. Close a bridge or add an urgent stop, and the fleet is replanned against capacity, delivery windows, and a 14:00 return deadline. Deliveries that cannot be reached are reported with a reason, not hidden.</p>
        <p className="flagship-stack">React and TypeScript in the browser. Java/Spring Boot and PostgreSQL behind revision-checked writes: stale writers get a 409, and interrupted background jobs recompute after a restart.</p>
        <div className="hero-actions">
          <a className="primary-button" href={demo} target="_blank" rel="noopener noreferrer" aria-label="Close a road in the DispatchRoom live demo">Close a road in the live demo <ArrowUpRight size={18}/></a>
          <a className="text-button" href={repo} target="_blank" rel="noopener noreferrer" aria-label="Explore DispatchRoom source on GitHub">Source on GitHub <ExternalLink size={16}/></a>
        </div>
      </div>
      <RouteSchematic/>
    </div>
    <div className="flagship-stats">{stats.map(stat => <div className="flagship-stat" key={stat.value}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
    <div className="flagship-foot">
      <div className="project-evidence">{evidence.map(link => <a key={link.path} href={`${repo}/blob/main/${link.path}`} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>
      <div className="tags">{['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Web Workers'].map(tag => <span key={tag}>{tag}</span>)}</div>
      <p className="project-note">Fictional network and deliveries; the routing heuristic is not guaranteed optimal. The hosted demo calculates in your browser, and Spring Boot and PostgreSQL run locally.</p>
    </div>
  </section>;
}
