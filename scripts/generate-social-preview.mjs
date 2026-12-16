import {deflateSync} from 'node:zlib';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const W=1200,H=630;
const C={bone:[247,243,234],ink:[32,36,29],olive:[92,107,60],ochre:[138,109,31],gold:[217,180,92],cream:[239,232,216],muted:[90,96,85]};
const glyphs={A:'01110/10001/10001/11111/10001/10001/10001',B:'11110/10001/10001/11110/10001/10001/11110',C:'01111/10000/10000/10000/10000/10000/01111',D:'11110/10001/10001/10001/10001/10001/11110',E:'11111/10000/10000/11110/10000/10000/11111',F:'11111/10000/10000/11110/10000/10000/10000',G:'01111/10000/10000/10111/10001/10001/01110',H:'10001/10001/10001/11111/10001/10001/10001',I:'11111/00100/00100/00100/00100/00100/11111',J:'00111/00010/00010/00010/10010/10010/01100',K:'10001/10010/10100/11000/10100/10010/10001',L:'10000/10000/10000/10000/10000/10000/11111',M:'10001/11011/10101/10101/10001/10001/10001',N:'10001/11001/10101/10011/10001/10001/10001',O:'01110/10001/10001/10001/10001/10001/01110',P:'11110/10001/10001/11110/10000/10000/10000',Q:'01110/10001/10001/10001/10101/10010/01101',R:'11110/10001/10001/11110/10100/10010/10001',S:'01111/10000/10000/01110/00001/00001/11110',T:'11111/00100/00100/00100/00100/00100/00100',U:'10001/10001/10001/10001/10001/10001/01110',V:'10001/10001/10001/10001/10001/01010/00100',W:'10001/10001/10001/10101/10101/10101/01010',X:'10001/01010/00100/00100/00100/01010/10001',Y:'10001/10001/01010/00100/00100/00100/00100',Z:'11111/00001/00010/00100/01000/10000/11111','&':'01100/10010/10100/01000/10101/10010/01101','.':'00000/00000/00000/00000/00000/01100/01100','/':'00001/00001/00010/00100/01000/10000/10000','-':'00000/00000/00000/11111/00000/00000/00000',' ':'00000/00000/00000/00000/00000/00000/00000'};
function make(file,kicker,lines,sub){
 const b=Buffer.alloc(W*H*4);
 const box=(x1,y1,x2,y2,c)=>{for(let y=Math.max(0,y1|0);y<Math.min(H,y2);y++)for(let x=Math.max(0,x1|0);x<Math.min(W,x2);x++){let k=(y*W+x)*4;b[k]=c[0];b[k+1]=c[1];b[k+2]=c[2];b[k+3]=255;}};
 const rr=(x1,y1,x2,y2,r,c)=>{for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++){const cx=Math.max(x1+r,Math.min(x,x2-r)),cy=Math.max(y1+r,Math.min(y,y2-r));if((x-cx)**2+(y-cy)**2<=r*r)box(x,y,x+1,y+1,c);}};
 const txt=(t,x,y,k,c)=>{for(const a of t.toUpperCase()){const g=(glyphs[a]||glyphs[' ']).split('/');for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(g[j][i]==='1')box(x+i*k,y+j*k,x+(i+1)*k,y+(j+1)*k,c);x+=6*k;}};
 box(0,0,W,H,C.bone);box(0,0,W,14,C.olive);box(0,H-14,W,H,C.ochre);
 rr(64,64,64+kicker.length*21+44,116,24,C.cream);txt(kicker,86,78,3,C.ochre);
 lines.forEach((l,i)=>txt(l,64,170+i*92,lines.length>2?8:10,C.ink));
 box(68,170+lines.length*92+8,220,170+lines.length*92+20,C.ochre);
 txt(sub,64,520,3,C.muted);txt('MOAVIASEO.COM',64,562,4,C.olive);
 // olive panel + rings + phone-ish card
 rr(880,90,1136,540,36,C.ink);rr(904,130,1112,500,24,C.olive);
 for(let r=118;r>30;r-=22){for(let a=0;a<360;a+=2){const x=1008+Math.cos(a*Math.PI/180)*r,y=300+Math.sin(a*Math.PI/180)*r;box(x-2,y-2,x+2,y+2,C.gold);}}
 txt('MH',968,272,9,C.bone);
 const crc=a=>{let n=~0;for(const v of a){n^=v;for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0)}return(~n)>>>0;};
 const ch=(t,x)=>{const z=Buffer.from(t),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(x.length);c.writeUInt32BE(crc(Buffer.concat([z,x])));return Buffer.concat([l,z,x,c]);};
 const raw=Buffer.alloc((W*4+1)*H);for(let y=0;y<H;y++)b.copy(raw,y*(W*4+1)+1,y*W*4,(y+1)*W*4);
 const hdr=Buffer.alloc(13);hdr.writeUInt32BE(W,0);hdr.writeUInt32BE(H,4);hdr[8]=8;hdr[9]=6;
 const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),ch('IHDR',hdr),ch('IDAT',deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))]);
 writeFileSync(join(process.cwd(),'public',file),png);return png.length;
}
mkdirSync(join(process.cwd(),'public'),{recursive:true});
const cards=[
 ['og-home.png','MOAVIA HASSAN',['WEBSITES, APPS','& AI THAT BRING','CUSTOMERS'],'WEB / ANDROID / AI / SEO'],
 ['og-web.png','WEB DEVELOPMENT',['WEB &','E-COMMERCE','DEVELOPMENT'],'REAL PROJECTS / FRONT PAGES'],
 ['og-android.png','ANDROID APPS',['ANDROID APP','DEVELOPMENT'],'KOTLIN / JETPACK COMPOSE'],
 ['og-ai.png','AI AUTOMATION',['AI AUTOMATIONS','& INTEGRATIONS'],'CHATBOTS / WORKFLOWS'],
 ['og-seo.png','SEO AEO GEO',['SEO / AEO / GEO','SERVICES'],'BE FOUND. BE CITED.'],
 ['og-projects.png','SELECTED WORK',['WEB & APP','PROJECTS'],'PROOF FIRST / PROMISES LATER'],
 ['og-blog.png','BLOG & GUIDES',['SEO & WEB','PROJECTS BLOG'],'PRACTICAL ARTICLES'],
 ['og-contact.png','CONTACT',['LETS BUILD','SOMETHING WORTH','SHARING'],'HELLO@MOAVIASEO.COM'],
 ['og-about.png','ABOUT',['ABOUT','MOAVIA HASSAN'],'BUILDING WITH PURPOSE'],
 ['og-guides.png','GUIDES',['SEO AEO GEO','GUIDES'],'CHECKLISTS / EXPLAINERS'],
 ['og-project-ranknova.png','PROJECT',['RANKNOVA'],'SEO TOOLS WEBSITE'],
 ['og-project-dark-agency.png','PROJECT',['MOAVIA SEO PRO'],'DARK THEME WEBSITE'],
 ['og-project-agency-multipage.png','PROJECT',['MOAVIA SEO PRO'],'MULTI-PAGE WEBSITE'],
 ['og-project-umm-e-aiman.png','PROJECT',['UMM-E-AIMAN'],'INSTITUTE & HOSTEL'],
 ['og-project-toolscresta.png','PROJECT',['TOOLSCRESTA'],'ONLINE UTILITIES'],
 ['og-project-draliwellness.png','PROJECT',['DR. ALI HASSAN'],'HEALTH & WELLNESS STORE'],
 ['og-project-moavia-app.png','ANDROID PROJECT',['MOAVIA SEO PRO'],'ANDROID APP STARTER'],
 ['og-project-mealverse.png','ANDROID PROJECT',['MEALVERSE'],'FOOD ORDERING APP'],
];
let total=0;for(const c of cards)total+=make(...c);
// Back-compat default = homepage card
make('social-preview.png','MOAVIA HASSAN',['WEBSITES, APPS','& AI THAT BRING','CUSTOMERS'],'WEB / ANDROID / AI / SEO');
console.log('Created '+cards.length+' per-page 1200x630 OG images ('+total+' bytes total).');
