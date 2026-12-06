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
for(let row=1; row<size; row++) {
	for(let col=0; col<size; col++) {
		let above=grid[row-1][col];
		let current=data[above][0];
		grid[row][col] = current;
		removeNeighboor(data, current, above);
		if(col > 0) { removeNeighboor(data, current, grid[row][col - 1]); }
	}
}
//console.table(grid)
// 9. Find the middle one
let middle = Math.floor(size/2)
return grid[middle][middle]
})()
