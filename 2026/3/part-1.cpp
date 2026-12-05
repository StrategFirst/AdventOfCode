#include <iostream>
#include <fstream>

#include <vector>
#include <string>

#include <algorithm>


int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(! input) return 1;

	std::vector<std::string> map;

	for(std::string line; std::getline(input, line); map.push_back(line));

	input.close();

	size_t size=map.size();

	size_t count = 0;

	// For each line
	for(size_t x=0; x<size-1; x++) {
		// For each column which could form a square
		for(size_t y=0; y<size-1; y++) {
			// If curent is a tree
			if( map[x][y] == '#' ) {
				// For every possibe square size
				for(size_t s=1; s<size - std::max(x, y); s++) {
					// Check all 4 corners
					if(
						(map[x][y + s] == '#')
						&& (map[x + s][y    ] == '#')
						&& (map[x + s][y + s] == '#')
					) {
						// std::cerr << x << "," << y << ":" << s+1 << std::endl;
						count++;
					}
				}
			}
		}
	}

	std::cout << count << std::endl;
	return 0;
}
