import{mkdirSync,readFileSync,writeFileSync}from'node:fs';
const e0={e:'#VALUE!'},e1={e:'#DIV/0!'},e2={e:'#NUM!'},e3={e:'#N/A'},e4={e:'#REF!'},e5={e:'#NAME?'},e6={e:'#CIRC!'},I=v=>v&&typeof v=='object'&&v.e!==void 0;
const W=/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/;
function N(v){if(I(v))return v;if(typeof v!='string')return v==null?0:typeof v=='number'?v:v?1:0;let t=v.trim(),p=t.endsWith('%');if(!W.test(t))return e0;return p?Number(t.slice(0,-1))/100:Number(t)}
function T(v){if(I(v))return v;if(typeof v!='number')return typeof v=='string'?v:v==null?'':v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
function B(v){if(I(v))return v;if(typeof v!='string')return v==null?!1:typeof v=='boolean'?v:v!=0;let t=v.toLowerCase();return t=='true'?!0:t=='false'?!1:e0}
function K(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function O(o,l,r){let a=l();if(I(a))return a;let b=r();if(I(b))return b;if(o=='&')return T(a)+T(b);if(o.length>1||'=<>'.includes(o)){if(a==null&&b==null)return o=='='||o=='<='||o=='>=';let x=a==null?K(b):K(a),y=b==null?K(a):K(b),s;if(a==null)a=x?x==1?'':!1:0;if(b==null)b=y?y==1?'':!1:0;if(x!=y)s=x<y?-1:1;else if(!x)s=a<b?-1:a>b?1:0;else if(x==1){a=a.toLowerCase();b=b.toLowerCase();s=a<b?-1:a>b?1:0}else s=a==b?0:a?1:-1;return eval('s'+(o=='='?'==':o=='<>'?'!=':o)+'0')}let p=N(a),q=N(b);if(I(p))return p;if(I(q))return q;let s;if(o=='+')s=p+q;else if(o=='-')s=p-q;else if(o=='*')s=p*q;else if(o=='/'){if(!q)return e1;s=p/q}else{if(!p&&!q)return e2;if(!p&&q<0)return e1;s=p**q;if(s!=s)return e2}return isFinite(s)?s:e2}
function p(s){let m=/^\$?([A-Z])\$?(\d+)$/.exec(s);return[m[1].charCodeAt(0)-65,+m[2]]}
function n(c,r){return String.fromCharCode(65+c)+r}
function g(a,b){let u=p(a),v=p(b);return[Math.abs(v[0]-u[0])+1,Math.abs(v[1]-u[1])+1,Math.min(u[0],v[0]),Math.min(u[1],v[1])]}
function q(a,b){let[w,h,c,r]=g(a,b),o=[];for(let j=0;j<h;j++)for(let k=0;k<w;k++)o.push(n(c+k,r+j));return o}
let G;
function R(r){let f=()=>G(r);f.$=r;return f}
function Q(a,b){let f=()=>e0;f.$=[a,b];return f}
function H(d){let v=d();if(I(v))return v;let x=N(v);return I(x)?x:Math.trunc(x)}
function Sm(v){let s=0;for(let x of v)s+=x;return isFinite(s)?s:e2}
function Tb(t){if(!t.$)return e0;let a=t.$;return typeof a=='string'?g(a,a):g(a[0],a[1])}
function Dy(a,k){if(a.length!=1)return e0;let v=a[0]();if(I(v))return v;let x=N(v);if(I(x))return x;let s=Math.floor(x);if(s<61||s>2958465)return e2;let d=new Date(Date.UTC(1899,11,31)+(s-1)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()}
function Lr(a,k){if(a.length<1||a.length>2)return e0;let v=a[0]();if(I(v))return v;let t=T(v),n=1;if(a.length>1){let x=H(a[1]);if(I(x))return x;n=x}if(n<0)return e0;return k?t.slice(0,n):t.slice(Math.max(0,t.length-n))}
function P(f,rf){let i=0,L=f.length;
let w=()=>{while(i<L&&f[i]==' ')i++};
let E=m=>{let l=m>4?V():E(m+1);for(;;){w();let s=f.slice(i,i+2),o;if(s=='<='||s=='>='||s=='<>')o=s;else if("=<>&+-*/^".includes(f[i]))o=f[i];else break;let k=m==0?(o.length>1||'=<>'.includes(o)):m==1?o=='&':m==2?'+-'.includes(o):m==3?'*/'.includes(o):o=='^';if(!k)break;i+=o.length;let r=E(m+1);l=`()=>O('${o}',${l},${r})`}return l};
let V=()=>{let d=0;for(;;){w();if(f[i]=='-'||f[i]=='+'){if(f[i]=='-')d=!d;i++}else break}let v=S();for(;;){w();if(f[i]=='%'){i++;v=`()=>O('/',${v},()=>100)`}else break}return d?`()=>O('-',()=>0,${v})`:v};
let S=()=>{w();let c=f[i];
if(c=='('){i++;let v=E(0);w();if(f[i]==')')i++;return v}
if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(f.slice(i));i+=m[0].length;return`()=>${JSON.stringify(m[1].replace(/""/g,'"'))}`}
if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(f.slice(i));i+=m[0].length;return`()=>${m[0]}`}
if(c>='A'&&c<='Z'||c>='a'&&c<='z'||c=='$'){let s=/^[A-Za-z$][A-Za-z0-9$]*/.exec(f.slice(i))[0];i+=s.length;let u=s.toUpperCase();
if(/^\$?[A-Z]\$?\d+$/.test(u)){u=u.replace(/\$/g,'');rf.add(u);w();if(f[i]==':'){i++;w();let m=/^\$?[A-Za-z]\$?\d+/.exec(f.slice(i));if(m){i+=m[0].length;let v=m[0].toUpperCase().replace(/\$/g,'');for(let r of q(u,v))rf.add(r);return`Q('${u}','${v}')`}}return`R('${u}')`}
if(u=='TRUE'||u=='FALSE')return`()=>${u=='TRUE'?'!0':'!1'}`;w();
if(f[i]=='('){i++;let a=[];w();if(f[i]!=')')for(;;){a.push(E(0));w();if(f[i]==','){i++;continue}break}w();if(f[i]==')')i++;return`()=>F.${u}(${a})`}
return`()=>e5`}
i++;return`()=>e5`};
return E(0)}
function L(v,c,t){let l=-1;for(let k=0;k<c.length;k++){let x=c[k];if(x==null||I(x)||typeof x!=typeof v)continue;let a=x,b=v;if(typeof v=='string'){a=x.toLowerCase();b=v.toLowerCase()}let s=a<b?-1:a>b?1:0;if(!t){if(!s)return k}else if(t==1){if(s<=0)l=k;else break}else{if(s>=0)l=k;else break}}return l}
function It(a,f){for(let t of a){let w=t.$?typeof t.$=='string'?[t.$]:q(t.$[0],t.$[1]):null;if(w){for(let r of w){let e=f(1,G(r));if(e!==void 0)return e}}else{let e=f(0,t());if(e!==void 0)return e}}}
function Ag(a){let v=[];let e=It(a,(k,x)=>{if(I(x))return x;if(k){if(typeof x=='number')v.push(x)}else{let y=N(x);if(I(y))return y;v.push(y)}});return e||v}
const F=new Proxy({
IF(...a){if(a.length<2||a.length>3)return e0;let v=a[0]();if(I(v))return v;let b=B(v);if(I(b))return b;return b?a[1]():a.length>2?a[2]():!1},
SUM(...a){let v=Ag(a);return I(v)?v:Sm(v)},
AVERAGE(...a){let v=Ag(a);if(I(v))return v;let s=Sm(v);return I(s)?s:v.length?s/v.length:e1},
MIN(...a){let v=Ag(a);return I(v)?v:v.length?Math.min(...v):0},
MAX(...a){let v=Ag(a);return I(v)?v:v.length?Math.max(...v):0},
COUNT(...a){if(!a.length)return e0;let c=0;It(a,(k,v)=>{if(I(v))return;if(k){if(typeof v=='number')c++}else if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&!I(N(v)))c++});return c},
CONCAT(...a){if(!a.length)return e0;let s='';let e=It(a,(k,v)=>{if(I(v))return v;s+=T(v)});return e||s},
LEFT(...a){return Lr(a,1)},
RIGHT(...a){return Lr(a,0)},
LEN(...a){if(a.length!=1)return e0;let v=a[0]();return I(v)?v:T(v).length},
DATE(...a){if(a.length!=3)return e0;let y=[];for(let d of a){let x=H(d);if(I(x))return x;y.push(x)}if(y[0]<1900||y[0]>9999)return e2;let s=Date.UTC(y[0],y[1]-1,y[2]),e=Math.round((s-Date.UTC(1899,11,31))/864e5)+(s>=Date.UTC(1900,2,1)?1:0);return e>=61&&e<=2958465?e:e2},
YEAR(...a){return Dy(a,0)},
MONTH(...a){return Dy(a,1)},
DAY(...a){return Dy(a,2)},
VLOOKUP(...a){if(a.length<3||a.length>4)return e0;let v=a[0]();if(I(v))return v;if(v==null)return e3;let t=Tb(a[1]);if(t.e)return t;let[w,h,c,r]=t,o=H(a[2]);if(I(o))return o;let f=a.length>3?B(a[3]()):!0;if(I(f))return f;if(o<1)return e0;if(o>w)return e4;let x=L(v,q(n(c,r),n(c,r+h-1)).map(G),f?1:0);return x<0?e3:G(n(c+o-1,r+x))},
INDEX(...a){if(a.length<2||a.length>3)return e0;let t=Tb(a[0]);if(t.e)return t;let[w,h,c,r]=t,y=H(a[1]);if(I(y))return y;let row=1,col=1;if(a.length==2){if(h==1&&w>1)col=y;else row=y}else{row=y;col=H(a[2]);if(I(col))return col}if(row<1||col<1)return e0;if(row>h||col>w)return e4;return G(n(c+col-1,r+row-1))},
MATCH(...a){if(a.length<2||a.length>3)return e0;let v=a[0]();if(I(v))return v;if(v==null)return e3;let t=Tb(a[1]);if(t.e)return t;let y=a.length>2?H(a[2]):1;if(I(y))return y;y=Math.sign(y);let[w,h,c,r]=t;if(h>1&&w>1)return e3;let x=L(v,q(n(c,r),n(c+w-1,r+h-1)).map(G),y);return x<0?e3:x+1}
},{get:(o,k)=>o[k]||(()=>e5)});
function S(L){let l=new Map(),s=new Map(),o=[];
for(let e of L){if(!e)continue;if(e.endsWith('\r'))e=e.slice(0,-1);let t=e.indexOf('\t');if(t<0)continue;let r=e.slice(0,t),c=e.slice(t+1);
if(c[0]=='='){let f=new Set();s.set(r,{c:P(c.slice(1),f),f});o.push(r)}
else l.set(r,c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
let z=new Set();for(let r of s.keys()){let y=new Set(),k=[...s.get(r).f];while(k.length){let x=k.pop();if(x==r){z.add(r);break}if(y.has(x))continue;y.add(x);let g=s.get(x);if(g)for(let j of g.f)k.push(j)}}
let m=new Map();
G=r=>{if(l.has(r))return l.get(r);if(s.has(r)){if(m.has(r))return m.get(r);let v=z.has(r)?e6:eval('('+s.get(r).c+')')();m.set(r,v);return v}return void 0};
return o.map(r=>{let v=G(r);return r+'\t'+(v==null?'0':I(v)?v.e:typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}).join('')}
let d0=process.env.MAKEFUN_INPUT_DIR||'/input',d1=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let k=1;k<11;k++){let d='i'+('00'+k).slice(-3),t=readFileSync(d0+'/'+d+'/workbook.txt','utf8');mkdirSync(d1+'/'+d,{recursive:!0});writeFileSync(d1+'/'+d+'/values.txt',S(t.split('\n')))}
