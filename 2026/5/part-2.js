let instructions = document.body.innerText.trim().split` `;
let current = [... new Array(10000)].map(_=>false);
let next = [0];
let count = 0;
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
		if( (res <= 9999) && (current[res] == false) ) {next.push(res); current[res] = true; count++; }
		if( count >= 500 ) { count = 0; next = [... (new Set(next))];}
	}
	next = [... new Set(next)];
	console.log(current, next.length);
} while( next.length > 0 );

current.map((x,i) => x ? i : 0).reduce((a,b)=>a+b, 0);
