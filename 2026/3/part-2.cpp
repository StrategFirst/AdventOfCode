#include <iostream>
#include <fstream>

#include <vector>
#include <string>

#include <algorithm>
#include <cmath>

void show(int w, int h, const std::vector<std::string> & m, int ax, int ay, int bx, int by, int cx, int cy, int dx, int dy) {
	for(int x=0; x<w; x++) {
		for(int y=0; y<h; y++) {
			if( ((x == ax) && (y == ay)) ||
				((x == bx) && (y == by)) ||
				((x == cx) && (y == cy)) ||
				((x == dx) && (y == dy)) ) {
				std::cerr << "\033[91;2m" << m[x][y] << "\033[0m";
			} else {
				std::cerr << m[x][y];
			}
		}
		std::cerr << "\n";
	}
	std::cerr << std::endl;
}

int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(! input) return 1;

	std::vector<std::string> map;

	for(std::string line; std::getline(input, line); map.push_back(line));

	input.close();

	size_t size=map.size();

	size_t count = 0;

	size_t rotation_factor=std::ceil( std::sqrt( size ) );

	// For each line
	for(size_t x=0; x<size-1; x++) {
		// For each column
		for(size_t y=0; y<size-1; y++) {
			// If curent is a tree
			if( map[x][y] == '#' ) {
				// For every possibe square size
				for(int s=1; s<size; s++) {
					// For every possible rotation
					for(int d=1-s; d<=s ; d++) {

						int x_b = x + d,
						    y_b = y + s;

						int x_c = x + s,
						    y_c = y - d;

						int x_d = x_b + s,
						    y_d = y_b - d;

						// Check if square remains in forest
						if( (x_b >= size) || (x_c >= size) || (x_d >= size)
							|| (y_b >= size) || (y_c >= size) || (y_d >= size) ) continue;
						if( (x_b < 0) || (x_c < 0) || (x_c < 0)
							|| (y_b < 0) || (y_c < 0) || (y_d < 0) ) continue;
						// Check 3 orther corners
						if(
							   (map[x_b][y_b] == '#')
							&& (map[x_c][y_c] == '#')
							&& (map[x_d][y_d] == '#')
						) {
							//show(size, size, map, x, y, x_b, y_b, x_c, y_c, x_d, y_d);
							count++;
						}
					}
				}
			}
		}
	}

	std::cout << count << std::endl;
	return 0;
}
