#!/usr/bin/env node
const styles = {
  banner: { r: (t,w)=>"═".repeat(w)+"\n║ "+t.toUpperCase()+" ║\n═".repeat(w) },
  block: { r: (t,w)=>{let o=[];for(let y=0;y<8;y++){let l="";for(let i=0;i<t.length;i++)l+="░▒▓█"[(t.charCodeAt(i)+y)%4].repeat(4);o.push(l);}return o.join("\n");}},
  bubble: { r: (t,w)=>"·"+"─".repeat(t.length+2)+"·\n│ "+t+" │\n│"+" ".repeat(w-2)+"│\n·"+"─".repeat(t.length+2)+"·" },
  slant: { r: (t,w)=>{let o=[];for(let y=0;y<5;y++){let l="";for(let i=0;i<t.length;i++)l+=" /|\\ "[(t.charCodeAt(i)+y*3)%4]+" ";o.push(l);}return o.join("\n");}},
  small: { r: (t,w)=>{let o=[];for(let y=0;y<4;y++){let l="";for(let i=0;i<t.length;i++)l+=" .,_/ "[(t.charCodeAt(i)*(y+1))%5];o.push(l);}return o.join("\n");}},
  standard:{ r: (t,w)=>{let o=[];for(let y=0;y<8;y++){let l="";for(let i=0;i<t.length;i++)l+=((t.charCodeAt(i)+y*7)%100<25?" ":(t.charCodeAt(i)+y*7)%100<50?".":(t.charCodeAt(i)+y*7)%100<75?"*":"#");o.push(l);}return o.join("\n");}}
};
const a=process.argv.slice(2),args={t:"",s:"banner",w:80,i:false,c:false};
a.forEach((x,i)=>{if(x==="--style"&&a[i+1])args.s=a[i+1];else if(x==="--width"&&a[i+1])args.w=parseInt(a[i+1]);else if(x==="--invert")args.i=true;else if(x==="--color")args.c=true;else if(!x.startsWith("--"))args.t=x;});
if(!args.t)console.log("Usage: node ascii-gen.js TEXT [--style banner|block|bubble|slant|small|standard] [--width N] [--invert] [--color]");else{let o=(styles[args.s]||styles.banner).r(args.t.toUpperCase(),args.w);if(args.i)o=o.split("").reverse().join("");console.log(o);}
