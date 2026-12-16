// Build-time icon resize (pure Node, no deps): 720px/84KB logo -> small icons.
// Runs after `vite build`, overwriting dist copies only; source PNGs unchanged
// so no binary files need to go through GitHub snapshot pushes.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {inflateSync,deflateSync} from 'node:zlib';
function decodePNG(buf){
 let off=8,w,h,bitDepth,colorType;const idat=[];
 while(off<buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8);
  if(type==='IHDR'){w=buf.readUInt32BE(off+8);h=buf.readUInt32BE(off+12);bitDepth=buf[off+16];colorType=buf[off+17]}
  if(type==='IDAT')idat.push(buf.subarray(off+8,off+8+len));
  off+=12+len}
 const ch=colorType===6?4:3,raw=inflateSync(Buffer.concat(idat)),stride=w*ch;
 const out=Buffer.alloc(h*stride);let p=0;
 for(let y=0;y<h;y++){const f=raw[p++];
  for(let x=0;x<stride;x++){const a=x>=ch?out[y*stride+x-ch]:0,b=y?out[(y-1)*stride+x]:0,c=x>=ch&&y?out[(y-1)*stride+x-ch]:0;
   let v=raw[p++];
   if(f===1)v=(v+a)&255;else if(f===2)v=(v+b)&255;else if(f===3)v=(v+((a+b)>>1))&255;
   else if(f===4){const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-2*c);
    v=(v+(pa<=pb&&pa<=pc?a:pb<=pc?b:c))&255}
   out[y*stride+x]=v}}
 return{w,h,ch,data:out};
}
const crcTable=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(buf){let c=0xffffffff;for(const b of buf)c=crcTable[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);
 const body=Buffer.concat([Buffer.from(type),data]);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(body));
 return Buffer.concat([len,body,crc])}
function encodePNG(w,h,ch,data){
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);
 ihdr[8]=8;ihdr[9]=ch===4?6:2;
 const stride=w*ch,raw=Buffer.alloc(h*(stride+1));
 for(let y=0;y<h;y++)data.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),
  chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
function resize(img,size){
 const{w,h,ch,data}=img,out=Buffer.alloc(size*size*ch),fx=w/size,fy=h/size;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const x0=Math.floor(x*fx),x1=Math.max(x0+1,Math.floor((x+1)*fx));
  const y0=Math.floor(y*fy),y1=Math.max(y0+1,Math.floor((y+1)*fy));
  for(let c=0;c<ch;c++){let sum=0,n=0;
   for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){sum+=data[(yy*w+xx)*ch+c];n++}
   out[(y*size+x)*ch+c]=Math.round(sum/n)}}
 return encodePNG(size,size,ch,out);
}
const src='public/site-logo.png';
if(existsSync(src)&&existsSync('dist')){
 const img=decodePNG(readFileSync(src));
 for(const[file,size]of[['dist/favicon.png',64],['dist/apple-touch-icon.png',180],['dist/site-logo.png',256]]){
  const png=resize(img,size);writeFileSync(file,png);
  console.log(file,size+'px',png.length,'bytes');}
}
