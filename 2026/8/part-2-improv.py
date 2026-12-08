import re

"""
Standard part 2 works but just for personnal satisfaction made a faster and better part 2 by :
	- Removing recursion
	- Improving segment computation ( from O(n) to ~O(c) )
This could be improved again by batching rather than doing character by character by either :
	- Giving each call to a different thread
	- Giving a range rather than just an index (and handling range cut)
"""

seed = None
start = None
length = None

with open('input') as file:
    while (x := (file.readline())):
        if (data := re.match(r"^Seed: (.+)$", x)):
            seed = data.group(1)
            continue
        if (data := re.match(r"^Password start: ([0-9]+)$", x)):
            start = int(data.group(1)) + 100000000000000
            continue
        if (data := re.match(r"Password length: ([0-9]+)$", x)):
            length = int(data.group(1))
            continue

def get_char(index, seed):
	if index < 0:
		return None

	base_length = len(seed)
	while index >= base_length:
		# Compute segment
		target = (index - base_length + 1)
		n = int( ((target*2)**.5) - 2)
		while (( (n*(n+1))//2 )) < target:
			n += 1
		seg_start = (base_length + ( (n*(n+1))//2 ))
		# Compute new index
		offset = seg_start - index - 1
		new_index=((n-1)*2) - (n - offset - 1)
		index = new_index
	return seed[index]


res = ''
for x in range(start-1, start + length - 1):
	res += get_char(x, seed)

print(res)
