all: build run clean

build: part-1 part-2

run:
	@find -executable -name "part-*" -exec {} \;

clean:
	@rm part-[1-9]

part-%:part-%.cpp
	@g++ -std=c++14 -o $@ $<
