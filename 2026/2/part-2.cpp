#include <iostream>
#include <fstream>
#include <algorithm>
#include <array>

int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(!input) return 1;

	std::array<int, 6> count;
	std::fill(count.begin(), count.end(), 0);
	char clr;

	while(input.peek() != EOF) {
		input.read(&clr, 1);
		switch(clr) {
			case 'r': count[0]++; break;
			case 'o': count[5]++; break;
			case 'y': count[4]++; break;
			case 'g': count[3]++; break;
			case 'b': count[2]++; break;
			case 'v': count[1]++; break;
		}
	}

	input.close();

	int dist=0, shift=0;
	for(int i=0; i<6; i++) {
		if(count[i] == 0) {
			shift++;
		} else {
			dist += (6 * (count[i]-1)) + (6 - shift);
			shift = 1;
		}
	}

	std::cout << dist << std::endl;
	return 0;
}
