#include <iostream>
#include <fstream>
#include <array>
#include <algorithm>
#include <climits>

int main() {
	std::ifstream input;
	input.open("input", std::fstream::in);
	if(!input) return 1;

	std::array<int, 1000> count;
	std::fill(count.begin(), count.end(), INT_MAX);

	for(std::string line; std::getline(input, line);) {
		int i=atoi(line.c_str());
		if(count[i] == INT_MAX) count[i]=0;
		count[i]++;
	}

	input.close();

	int res = 1;
	for(int i=0; i<3; i++) {
		int i_max = std::distance(count.begin(), std::min_element(count.begin(), count.end()));
		count[i_max] = INT_MAX;
		res *= i_max;
	}

	std::cout << res << std::endl;
	return 0;
}
