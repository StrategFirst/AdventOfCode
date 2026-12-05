let instructions = document.body.innerText.trim().split` `;
let current = new Set([0]);
let next = [... current];

do {
    let value = next.pop();
    console.log("processing", value);
	for(let instruction of instructions) {
		let data, res;
		// Digit case
		if(data = instruction.match(/\[([0-9])\]/)) {
			res = parseInt(`${value}${data[1]}`);
		}
		// Multiply case
		if(data = instruction.match(/\[\*([0-9])\]/)) {
			res = value * parseInt(data[1]);
		}
		// Divide case
		if(data = instruction.match(/\[\/([0-9])\]/)) {
			res = Math.floor( value / parseInt(data[1]) );
		}
		// Replace case
		if(data = instruction.match(/\[([0-9])->([0-9])\]/)) {
			res = parseInt(`${value}`.replaceAll(data[1], data[2]));
		}
		// Octal case
		if(data = instruction.match(/\[oct\]/)) {
			res = parseInt(value.toString(8));
		}
		// Backspace case
		if(data = instruction.match(/\[bksp\]/)) {
			str = `${value}`;
			res = +(str.substring(0, str.length-1));
		}
		if( (res <= 9999) && (!current.has(res)) ) {next.push(res); current.add(res);}
	}
	next = [... new Set(next)];
	console.log(current, next.length);
} while( next.length > 0 );


console.log([... current].reduce((a,b)=>a+b,0))
