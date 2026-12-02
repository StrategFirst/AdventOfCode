#include <iostream>
#include <fstream>
#include <array>
#include <algorithm>


int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(! input) return 1;

	std::array<int, 1000> count;
	std::fill(count.begin(), count.end(), 0);

	for(std::string line; std::getline(input, line); count[std::atoi(line.c_str())]++);

	input.close();

	int res = 1;
	for(int i=0; i<3; i++) {
		int i_max = std::distance(count.begin(), std::max_element(count.begin(), count.end()));
		count[i_max] = 0;
		res *= i_max;
	}

	std::cout << res << std::endl;
	return 0;
}
