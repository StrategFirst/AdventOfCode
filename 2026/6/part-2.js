(()=>{
// 1. Gather data
let data = Object.fromEntries(document.body.innerText.trim().split('\n').map(line=>line.split('-')).map(([a,b])=>([parseInt(a), b.split(',').map(i=>parseInt(i))])))
// 2. Make sure all id's have entries
Object.values(data).flat().forEach(k => data[k] || (data[k] = []))
// 3. Add all reverses
Object.keys(data).forEach(k => data[k].forEach(x => data[x].push(+k)))
// 4. Make sure there isn't a duplicate (which there's for sure)
Object.keys(data).forEach(k => {data[k] = [... (new Set(data[k]))]})
/* Since this is a graph over a grid, and we suppose that it's full, a corner can be identified by having only 2 neighbour and a side by having only 3, let's now build a grid of ids */
// 5. Let's build an empty grid
let size = Math.sqrt(Object.keys(data).length);
let grid = [... new Array(size)].map(_=>[... new Array(size)].map(_=>null))
// Utlities
function removeNeighboor(area, x, y) { 
if(! area[x]){console.error('x', area[x], x, y);}
if(! area[y]){console.error('y', area[y], x, y);}
area[x] = area[x].filter(k => k != y); area[y] = area[y].filter(k => k != x); }
// 6. Place the first corner
let first = Object.entries(data).filter(([k,v])=>v.length==2)[0][0]
grid[0][0] = first
// 7. Place the first row
for(let i=1; i<size; i++) {
  let next = data[first].filter(n => data[n].length < 4)[0];
  grid[0][i] = next;
  removeNeighboor(data, first, next);
  first = next;
}
// 8. Place all remaining rows
// 8.1. And keep in memory a reverse dictionnary
let lookup = {};
for(let row=1; row<size; row++) {
	for(let col=0; col<size; col++) {
		let above=grid[row-1][col];
		let current=data[above][0];
		grid[row][col] = current;
		removeNeighboor(data, current, above);
		if(col > 0) { removeNeighboor(data, current, grid[row][col - 1]); }
		lookup[current] = [row,col];
	}
}
// 9. Anchor points

let t1x = 56 - 47, t1y = 35 - 30;
let t2x = 56 - 29, t2y = 35 - 59;
let t3x = 29 - 47, t3y = 59 - 30;

for(let tc=1; tc<=8; tc++) {
for(let ope=0; ope<=tc*4; ope++) {
let ax, ay, bx, by, cx, cy;
[ax, ay] = lookup[1];
[bx, by] = lookup[2];
[cx, cy] = lookup[3];
for(let step=0; step<tc; step++) {
switch((ope>>(2*step))&3) {
case 0: // flip x
ax = size - ax; bx = size - bx; cx = size - cx;
break;
case 1: // flip y
ay = size - ay; by = size - by; cy = size - cy;
break;
case 2: // r+
temp = ax; ax = size - ay; ay = temp; temp = bx; bx = size - by; by = temp; temp = cx; cx = size - cy; cy = temp;
break;
case 3: // r-
temp = ay; ay = size - ax; ax = temp; temp = by; by = size - bx; bx = temp; temp = cy; cy = size - cx; cx = temp;
break;
}
}
if( (cx-ax == t1x) && (cy-ay == t1y)
 && (cx-bx == t2x) && (cy-by == t2y)
 && (bx-ax == t3x) && (by-ay == t3y) ) {
console.log(`Transformation found : transformation required ${tc} , steps : ${ ope.toString(4).padStart(tc, 0) }`);

let resX, resY; [resX, resY]=lookup[2026];
for(let step=0; step<tc; step++) {
switch((ope>>(2*step))&3) {
case 0: // flip x
resX = size - resX;
break;
case 1: // flip y
resY = size - resY;
break;
case 2: // r+
temp = resX; resX = size - resY; resY = temp;
break;
case 3: // r-
temp = resY; resY = size - resX; resX = temp;
break;
}
}
let trX = 47 - ax; resX += trX;
let trY = 30 - ay; resY += trY;
console.log(`${resX},${resY}`);
return;
}
}
}

console.error("Unable to find operation");
})()
