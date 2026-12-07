import re

waypoints = dict()
depends_l = dict()
depends_b = dict()

with open('input') as file:
    while (x := (file.readline())):
        if (data := re.match(r"^([A-Z]+) is at ([0-9]+),([0-9]+)$", x)):
            waypoint = data.group(1)
            x = int(data.group(2))
            y = int(data.group(3))
            ###
            waypoints[waypoint] = (x, y)
            ###
            continue
        if (data := re.match(r"([A-Z]+) is ([+-][0-9]+),([+-][0-9]+) from ([A-Z]+)", x)):
            waypoint = data.group(1)
            dx = int(data.group(2))
            dy = int(data.group(3))
            depends = data.group(4)
            ###
            depends_l[waypoint] = (depends, dx, dy)
            ###
            continue
        if (data := re.match(r"([A-Z]+) is between ([A-Z]+) and ([A-Z]+)", x)):
            waypoint = data.group(1)
            a = data.group(2)
            b = data.group(3)
            ###
            depends_b[waypoint] = (a, b)
            ###
            continue
        

def recursive_search(target):
    global waypoints, depends_l, depends_b
    
    if target in waypoints:
        return
    
    if target in depends_l:
        (depends, dx, dy) = depends_l[target]
        recursive_search(depends)
        (wx, wy) = waypoints[depends]
        x = wx + dx
        y = wy + dy
        waypoints[target] = (x, y)
        del depends_l[target]
        #print("%10s <%i,%i> is <%i,%i> off from %10s <%i,%i>" % (target, x, y, dx, dy, depends, wx, wy))
        return
    
    if target in depends_b:
        (a, b) = depends_b[target]
        recursive_search(a)
        recursive_search(b)
        (ax, ay) = waypoints[a]
        (bx, by) = waypoints[b]
        x = (ax + bx)//2
        y = (ay + by)//2
        waypoints[target] = (x, y)
        del depends_b[target]
        #print("%10s <%i,%i> is between %10s <%i,%i> and %10s <%i,%i>" % (target, x, y, a, ax, ay, b, bx, by))
        return
    
    print('issue')
    return

recursive_search('SHOVEL')
print(waypoints['SHOVEL'])
