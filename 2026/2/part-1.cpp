#include <iostream>
#include <fstream>
#include <algorithm>

int step(char color, int shift) {
	int res = -shift;
	switch(color) {
		case 'r': res+=6; break;
		case 'o': res+=1; break;
		case 'y': res+=2; break;
		case 'g': res+=3; break;
		case 'b': res+=4; break;
		case 'v': res+=5; break;
		default: return 0;
	}
	if(res <= 0) res += 6;
	return res;
}

int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(!input) return 1;

	int distance = 0, shift = 0;
	while(input.peek() != EOF) {
		char clr;
		input.read(&clr, 1);
		int res = step(clr, shift);

		distance += res;
		shift = (res + shift) % 6;
	}

	input.close();

	std::cout << distance << std::endl;
	return 0;
}
