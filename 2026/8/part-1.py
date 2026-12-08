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
            start = int(data.group(1))
            continue
        if (data := re.match(r"Password length: ([0-9]+)$", x)):
            length = int(data.group(1))
            continue

i = 0
while len(seed) < (length + start):
	seed += (seed[i:(i*2)+1])[::-1]
	i += 1

print(seed[start - 1:start + length - 1])
