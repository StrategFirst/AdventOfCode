let instructions = document.body.innerText.trim().split` `;
let current = new Set([0]);
for(let step = 0; step<3; step++) {
let next = new Set();
for(let instruction of instructions) {
// Digit case
if(data = instruction.match(/\[([0-9])\]/)) { 
for(let value of current) { next.add(+(`${value}${data[1]}`)) }
}
// Multiply case
if(data = instruction.match(/\[\*([0-9])\]/)) { 
for(let value of current) { next.add(value*(+(data[1]))) }
}
// Divide case
if(data = instruction.match(/\[\/([0-9])\]/)) { 
for(let value of current) { next.add(Math.floor(value/(+(data[1])))) }
}
// Replace case
if(data = instruction.match(/\[([0-9])->([0-9])\]/)) { 
for(let value of current) { next.add(+(`${value}`.replaceAll(data[1],data[2]))) }
}
// Octal case
if(data = instruction.match(/\[([0-9])->([0-9])\]/)) { 
for(let value of current) { next.add(+(value.toString(8))) }
}
// Backspace case
if(data = instruction.match(/\[([0-9])->([0-9])\]/)) { 
for(let value of current) {
let str = `${value}`;
let now = str.substring(0, str.length-1);
if(now != '') next.add(+now); 
}
}

}
current = new Set([... current,... next]);
}
console.log([... current].reduce((a,b)=>a+b,0))
