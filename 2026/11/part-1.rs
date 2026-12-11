use std::fs;


fn main() { /*
	let _ = fs::read_to_string("input")
		.unwrap()
		.lines()
		.map(String::from)
		.map(|x :String| x.split(' ').collect())
		.for_each( |line :Vec<String>| line.into_iter().for_each(|seg :String| println!(" > {}", seg) ) ); */

	let mut k: i64 = 2026;
	fs::read_to_string("input")
		.unwrap()
		.lines()
		.map(|line| line.split(' ').collect::<Vec<&str>>())
		.for_each(|line| { 
			if line.len() == 9 {
				let limit: i64 = line[8].parse().unwrap();
				if line[7] == ">" {
					if k <= limit { return; }
				} else {
					if k >= limit { return; }
				}
			}
			
			if line[3] == "+" {
				let delta: i64 = line[4].parse().unwrap();
				k = k + delta;
			} else {
				let delta: i64 = line[2].parse().unwrap();
				k = delta - k;
			}
			
		});
	println!("{}", k);
    
}

