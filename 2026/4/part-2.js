let source = document.body.innerText.replaceAll('\n','');
// 1. Begin with at least the number of uniq chars
let length = (new Set(source.split``)).size;

// 2. For every possible length (atmost the string itself)
for(; length<source.length; length++) {
  // 3. Split text in chuncks of `length` length
  let chunks = source.match(new RegExp(`.{1,${length}}`,'g'));

  // 4. Make sure chunkcs match
  let ok=true;
  for(let slot=0; slot<length; slot++) {
    // 4.1. Keep in memory the char over all chunck
    let char=null;
    // 4.2. Compare them
    for(let chunck of chunks) {
      if(chunck.length <= slot) continue;
      if(chunck[slot] == '?') continue;
      if(char == null) {char=chunck[slot]; continue;}
      if(char != chunck[slot]) {ok=false; break;}
    }
    if(!ok) break;
  }
  if(ok) { console.log(length); break;}
}
