const fs=require("fs");
const endRe=/(from\s+['"][^'"]+['"]|^import\s+['"][^'"]+['"]);?\s*$/;
global.edit=(f,pairs,imports=[])=>{let s=fs.readFileSync(f,"utf8");const crlf=s.includes("\r\n");s=s.replace(/\r\n/g,"\n");
 for(const [a,b] of pairs){if(!s.includes(a))throw new Error(f+": "+a);s=s.split(a).join(b);}
 for(const line of imports){if(s.includes(line))continue;const lines=s.split("\n");let last=-1;for(let i=0;i<lines.length;i++){if(/^import\s/.test(lines[i])){let j=i;while(j<lines.length&&!endRe.test(lines[j]))j++;last=j;i=j;}}lines.splice(last+1,0,line);s=lines.join("\n");}
 fs.writeFileSync(f,crlf?s.replace(/\n/g,"\r\n"):s);};
