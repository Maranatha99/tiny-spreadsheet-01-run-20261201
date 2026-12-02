const fs=require("fs"),{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
const Y="#VALUE!",W="#N/A",R="#REF!",D="#DIV/0!",J="#NUM!",G="#CIRC!",H="#NAME?";
const E=c=>({e:c}),e=v=>v&&v.e,tr=Math.trunc;
const NR=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(%?)\s*$/i;
let S="",I=0,refs=[],m,L={},F={},ED={};
const nn=v=>typeof v=="number",ss=v=>typeof v=="string",bb=v=>typeof v=="boolean";
const N=v=>v===undefined?0:nn(v)?v:bb(v)?+v:e(v)?v:(m=NR.exec(v))?Number(m[1])*(m[2]?1/100:1):E(Y);
const T=v=>v===undefined?"":ss(v)?v:bb(v)?v?"TRUE":"FALSE":e(v)?v:+v.toPrecision(15)+"";
const B=v=>e(v)?v:ss(v)?(v=v.toLowerCase())=="true"?true:v=="false"?false:E(Y):!!v;
const rk=v=>v===undefined?9:nn(v)?0:ss(v)?1:2;
const C=(a,b,o)=>{
if(e(a))return a;if(e(b))return b;
if(a===undefined)a=b===undefined?0:[0,"",false][rk(b)];
if(b===undefined)b=[0,"",false][rk(a)];
let x=rk(a),y=rk(b),c=x-y;
if(!c)c=x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0;
return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]};
const lk=(L,v,t)=>{
let q=rk(v),b=-1;
for(let k=0;k<L.length;k++){let c=L[k];
if(c===undefined||e(c)||rk(c)!=q)continue;
if(t==0){if(C(c,v,"="))return k}else if(C(c,v,t==1?">":"<"))break;else b=k}
return b};
function val(r){let f=F[r];
if(!f)return L[r];
if(f.done)return f.v;
if(f.circ||f.busy)return E(G);
f.busy=f.done=1;return f.v=f.t()}
function fmt(v){return v===undefined?"0":nn(v)?v+"":ss(v)?JSON.stringify(v):bb(v)?v?"TRUE":"FALSE":v.e}
function agg(a,g){
let s=a.flatMap(x=>x.R?x.R.map(r=>val(r)):[N(x())]),z=s.find(e);
if(z)return z;
s=s.filter(nn);
let t=s.reduce((p,v)=>p+v,0);
return g==0?isFinite(t)?t:E(J):g==1?s.length?isFinite(t)?t/s.length:E(J):E(D):g==2?s.length?Math.min(...s):0:s.length?Math.max(...s):0}
function vl(a){
let v=a[0]();if(e(v))return v;if(v===undefined)return E(W);
let t=a[1];if(!t.R)return E(Y);
let c=N(a[2]());if(e(c))return c;c=tr(c);
let ap=a[3]?B(a[3]()):true;if(e(ap))return ap;
if(c<1)return E(Y);
let w=t.W;if(c>w)return E(R);
let p=lk(t.R.filter((_,k)=>k%w==0).map(r=>val(r)),v,ap?1:0);if(p<0)return E(W);
return val(t.R[p*w+c-1])}
function ix(a){
let g=a[0];if(!g.R)return E(Y);
let w=g.W,h=g.R.length/w;
if(a.length==2)a=h==1&&w>1?[0,()=>1,a[1]]:[0,a[1],()=>1];
let r=N(a[1]());if(e(r))return r;r=tr(r);if(r<1)return E(Y);
let c=N(a[2]());if(e(c))return c;c=tr(c);if(c<1)return E(Y);
if(r>h||c>w)return E(R);
return val(g.R[(r-1)*w+c-1])}
function mt(a){
let v=a[0]();if(e(v))return v;if(v===undefined)return E(W);
let g=a[1];if(!g.R)return E(Y);
let t=a[2]?N(a[2]()):1;if(e(t))return t;t=Math.sign(tr(t));
let w=g.W;if(g.R.length/w>1&&w>1)return E(W);
let p=lk(g.R.map(r=>val(r)),v,t);
return p<0?E(W):p+1}
function lr(a,rt){
let s=T(a[0]());if(e(s))return s;
let n=a[1]?N(a[1]()):1;if(e(n))return n;n=tr(n);
if(n<0)return E(Y);
return rt?n?s.slice(-n):"":s.slice(0,n)}
function dt(a){
let v=a.map(x=>N(x())),z=v.find(e);if(z)return z;
let y=tr(v[0]),n=tr(v[1]),d=tr(v[2]);
if(y<1900||y>9999)return E(J);
let s=Date.UTC(y,n-1,d)/864e5+25569;
if(!(s>=61&&s<=2958465))return E(J);
return s}
function ymd(a,w){
let s=N(a[0]());if(e(s))return s;s=Math.floor(s);
if(s<61||s>2958465)return E(J);
let d=new Date((s-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w]}
const FN={SUM:[1,1/0,a=>agg(a,0)],AVERAGE:[1,1/0,a=>agg(a,1)],MIN:[1,1/0,a=>agg(a,2)],MAX:[1,1/0,a=>agg(a,3)],
COUNT:[1,1/0,a=>{let n=0;
for(let x of a){if(x.R){for(let r of x.R)if(nn(val(r)))n++}
else{let v=x();n+=nn(v)||bb(v)||ss(v)&&!e(N(v))?1:0}}
return n}],
IF:[2,3,a=>{let c=B(a[0]());if(e(c))return c;return c?a[1]():(a[2]?a[2]():false)}],
VLOOKUP:[3,4,vl],INDEX:[2,3,ix],MATCH:[2,3,mt],
CONCAT:[1,1/0,a=>{let s=a.flatMap(x=>x.R?x.R.map(r=>val(r)):[x()]).map(T),z=s.find(e);
if(z)return z;return s.join("")}],
LEFT:[1,2,a=>lr(a,0)],RIGHT:[1,2,a=>lr(a,1)],
LEN:[1,1,a=>{let s=T(a[0]());return s.length??s}],
DATE:[3,3,dt],YEAR:[1,1,a=>ymd(a,0)],MONTH:[1,1,a=>ymd(a,1)],DAY:[1,1,a=>ymd(a,2)]};
function sp(){while(S[I]<=" ")I++}
function A(){
let c=S[I];
if(c=='"'){m=/"((?:""|[^"])*)"/.exec(S.slice(I));I+=m[0].length;let o=m[1].replace(/""/g,'"');return ()=>o}
if(c=="("){I++;let t=P(0);if(S[I]==")")I++;return ()=>t()}
if(c>="0"&&c<="9"){m=/^[\d.]+/.exec(S.slice(I));I+=m[0].length;let v=+m[0];return ()=>v}
m=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(I));
if(m){I+=m[0].length;let r=m[1].toUpperCase()+m[2],c1=r.charCodeAt()-65,n1=+m[2];sp();
if(S[I]==":"){I++;sp();m=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(I));I+=m[0].length;let c2=m[1].toUpperCase().charCodeAt()-65,n2=+m[2];
if(c1>c2){let t=c1;c1=c2;c2=t}if(n1>n2){let t=n1;n1=n2;n2=t}
let q=[];for(let y=n1;y<=n2;y++)for(let x=c1;x<=c2;x++)q.push(String.fromCharCode(65+x)+y);
refs.push(...q);
let t=()=>E(Y);t.R=q;t.W=c2-c1+1;return t}
refs.push(r);
let t=()=>val(r);t.R=[r];t.W=1;return t}
let w="";while(S[I]&&/[a-z]/i.test(S[I])||/\d/.test(S[I]))w+=S[I++];
sp();
let u=w.toUpperCase();
if(S[I]=="("){I++;let g=[];
if(S[I]!=")")for(;;){g.push(P(0));if(S[I]==",")I++;else break}
if(S[I]==")")I++;
let f=FN[u];
return()=>f?g.length<f[0]||g.length>f[1]?E(Y):f[2](g):E(H)}
return{TRUE:()=>true,FALSE:()=>false}[u]||(()=>E(H))}
function U(){
sp();
if(S[I]=="-"||S[I]=="+"){let n=S[I++]=="-",a=U();return n?()=>{let x=N(a());return e(x)?x:-x}:a}
let l=A();sp();
while(S[I]=="%"){I++;let a=l;l=()=>{let x=N(a());return e(x)?x:x/100};sp()}
return l}
function bin(o,l,r){
return()=>{let x=l();if(e(x))return x;let y=r();if(e(y))return y;
if(o=="&")return T(x)+T(y);
if("+-*/^".includes(o)){x=N(x);if(e(x))return x;y=N(y);if(e(y))return y;
let z=o=="+"?x+y:o=="-"?x-y:o=="*"?x*y:o=="/"?y?x/y:E(D):x==0?y==0?E(J):y<0?E(D):0:Math.pow(x,y);
return e(z)?z:isFinite(z)?z:E(J)}
return C(x,y,o)}}
function P(d){
let l=U();
for(;;){
let q=S.slice(I,I+2),t=q=="<>"||q=="<="||q==">=",o=t?q:S[I],pr=t?0:"=<>".includes(o)?0:o=="&"?1:"+-".includes(o)?2:"*/".includes(o)?3:o=="^"?4:-1;
if(pr<0||pr<d)break;
I+=o.length;
l=bin(o,l,P(pr+1))}
return l}
function isCyc(x,t=x,s={}){for(let y of ED[x]||[]){if(y==t)return 1;if(!s[y]){s[y]=1;if(isCyc(y,t,s))return 1}}return 0}
for(let id of fs.readdirSync(IN).sort()){
let tx=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8");
L={};F={};ED={};
for(let ln of tx.split("\n")){if(!ln)continue;
let[r,c=""]=ln.split("\t");
if(c[0]=="=")F[r]={s:c.slice(1)};
else L[r]=c[0]=="'"?c.slice(1):{"TRUE":true,"FALSE":false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
for(let r in F){S=F[r].s;I=0;refs=[];F[r].t=P(0);ED[r]=refs}
for(let r in F)F[r].circ=isCyc(r);
let o="";for(let r in F)o+=r+"\t"+fmt(val(r))+"\n";
fs.mkdirSync(OU+"/"+id,{recursive:!0});
fs.writeFileSync(OU+"/"+id+"/values.txt",o)}
