// SPDX-License-Identifier: MIT
// Synthetic data and the map source for the dashboard worked example (fictional region, vans and routes).
// mapSource(selectedId) returns an engine source ({seconds}) => canvas: flat tones, roads mid, routes bright,
// vans white with a black halo, and a ring on the selected van.
export const districts = [
  {name: 'Harbour', x: .18, y: .62}, {name: 'Old Mill', x: .42, y: .30},
  {name: 'Kestrel Park', x: .70, y: .22}, {name: 'Southgate', x: .58, y: .78}, {name: 'Depot', x: .36, y: .55}
];
// Route polylines in normalised map coordinates (fictional region).
export const routes = {
  R1: [[.36,.55],[.30,.48],[.24,.52],[.16,.60],[.20,.70],[.30,.66],[.36,.55]],
  R2: [[.36,.55],[.40,.42],[.44,.30],[.52,.24],[.62,.20],[.72,.20],[.80,.28],[.72,.34],[.60,.36],[.48,.44],[.36,.55]],
  R3: [[.36,.55],[.46,.62],[.56,.70],[.62,.80],[.70,.82],[.76,.72],[.66,.62],[.52,.58],[.36,.55]],
  R4: [[.36,.55],[.42,.50],[.54,.48],[.68,.46],[.84,.44],[.88,.56],[.80,.64],[.64,.56],[.36,.55]]
};
export const vans = [
  {id: 'NL-07', route: 'R2', driver: 'A. Okafor', stops: '14 / 22', eta: '17:40', status: 'late', note: '+18 min, traffic on Mill Road', off: .12, speed: .010},
  {id: 'NL-12', route: 'R3', driver: 'M. Varga', stops: '9 / 19', eta: '18:05', status: 'stopped', note: 'Stationary 11 min at Southgate Quay', off: .48, speed: 0},
  {id: 'NL-19', route: 'R4', driver: 'J. Lindqvist', stops: '6 / 17', eta: '18:20', status: 'offroute', note: '420 m off planned route', off: .30, speed: .008},
  {id: 'NL-03', route: 'R1', driver: 'P. Ruiz', stops: '18 / 20', eta: '16:55', status: 'late', note: '+9 min, customer not home x2', off: .70, speed: .012},
  {id: 'NL-21', route: 'R2', driver: 'S. Haddad', stops: '11 / 24', eta: '18:10', status: 'ok', note: '', off: .55, speed: .011},
  {id: 'NL-02', route: 'R1', driver: 'T. Brennan', stops: '4 / 16', eta: '18:45', status: 'ok', note: '', off: .25, speed: .013},
  {id: 'NL-30', route: 'R3', driver: 'K. Ito', stops: '15 / 18', eta: '16:30', status: 'ok', note: '', off: .82, speed: .009},
  {id: 'NL-11', route: 'R4', driver: 'D. Mensah', stops: '12 / 21', eta: '17:55', status: 'ok', note: '', off: .66, speed: .010},
  {id: 'NL-26', route: 'R2', driver: 'L. Moreau', stops: '7 / 20', eta: '18:30', status: 'ok', note: '', off: .86, speed: .012},
  {id: 'NL-15', route: 'R3', driver: 'E. Novak', stops: '10 / 23', eta: '18:15', status: 'ok', note: '', off: .20, speed: .010}
];
export const summary = {onRoute: 34, total: 38, late: 2, stopped: 1, offRoute: 1, delivered: 412, planned: 655};

function along(points, t) {
  const seg = []; let total = 0;
  for (let i = 1; i < points.length; i++) { const d = Math.hypot(points[i][0]-points[i-1][0], points[i][1]-points[i-1][1]); seg.push(d); total += d; }
  let target = ((t % 1) + 1) % 1 * total;
  for (let i = 0; i < seg.length; i++) {
    if (target <= seg[i]) { const k = target / seg[i]; return [points[i][0] + (points[i+1][0]-points[i][0])*k, points[i][1] + (points[i+1][1]-points[i][1])*k]; }
    target -= seg[i];
  }
  return points[0];
}
export function vanPosition(van, seconds) { return along(routes[van.route], van.off + van.speed * seconds); }

// Procedural source canvas for the Living ASCII engine: land, coast, roads, routes, vans (brightest).
export function mapSource(selectedId = 'NL-07') {
  const w = 720, h = 480, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const coast = [[0,.86],[.08,.80],[.10,.70],[.06,.58],[.12,.46],[.10,.34],[.18,.22],[.30,.14],[.46,.08],[.62,.06],[.80,.06],[1,.10],[1,1],[0,1]];
  const roads = [[[.10,.50],[.96,.48]],[[.40,.10],[.36,.96]],[[.20,.30],[.90,.80]],[[.50,.10],[.70,.96]]];
  const line = (pts, width, grey) => { g.strokeStyle = `rgb(${grey},${grey},${grey})`; g.lineWidth = width; g.beginPath(); pts.forEach(([x,y],i) => i ? g.lineTo(x*w, y*h) : g.moveTo(x*w, y*h)); g.stroke(); };
  return ({seconds = 0} = {}) => {
    // Flat tones only: no land texture, so routes and vans read as the subject.
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    line(coast.slice(0, 12), 4, 110);
    roads.forEach(r => line(r, 2, 55));
    Object.values(routes).forEach(r => line(r, 3, 140));
    g.fillStyle = '#fff'; g.fillRect(.36*w - 9, .55*h - 9, 18, 18);
    for (const v of vans) {
      const [x, y] = vanPosition(v, seconds), r = v.id === selectedId ? 13 : 8;
      g.fillStyle = '#000'; g.beginPath(); g.arc(x*w, y*h, r + 4, 0, Math.PI*2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x*w, y*h, r, 0, Math.PI*2); g.fill();
      if (v.id === selectedId) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x*w, y*h, r + 9, 0, Math.PI*2); g.stroke(); }
    }
    return c;
  };
}
