import re

"""
Seed: abcde
Password start: 60
Password length: 8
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
	n=0
	base_length = len(seed)
	if index < base_length:
		return seed[index]
	while (( (n*(n+1))//2 )) < index - base_length + 1:
		n += 1
	seg_start = (base_length + ( (n*(n+1))//2 ))
	offset = seg_start - index - 1
	new_index=((n-1)*2) - (n - offset - 1)

	print(index)
	return get_char(new_index, seed)

res = ''
for x in range(start-1, start + length - 1):
	res += get_char(x, seed)

print(res)
