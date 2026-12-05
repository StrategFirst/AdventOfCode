function progmatch(bc, prog) { for(let i=0; i<bc.length; i++) { if( (bc[i]!='?') && (bc[i]!=prog[i%prog.length]) ) { return false; } } return true; }

let g = [];
document.body.innerText.split`\n`.filter(l=>l).map( (bc,ind,arr) => {
        if( bc.match(/^\?+$/) ) { return 1; }
        // brut force
        let charset = [... (new Set(bc.split``.filter(a=>a.match(/[a-z]/))))];
        let proglist=charset;
        let l=1;
        for(;l<bc.length;l++) {
                for(let testprog of proglist) if(progmatch(bc, testprog)) { if(l>1){g.push([bc, testprog])}; return l; }
                let oldproglist = proglist;
                proglist = [];
                for(let chars of charset) {
                        for(let oldprogs of oldproglist) {
                                proglist.push(chars + oldprogs);
                        }
                }
        }
        //console.log(ind,arr.length);
        return l; } ).reduce( (a,c) => a+c , 0 )
