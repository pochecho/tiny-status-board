const net=require('net');
const H=process.env.PX_HOST,P=+(process.env.PX_PORT||443),N=+(process.env.PX_POOL||40);
let live=0;
function dial(){
 if(live>=N)return; live++; const t0=Date.now();
 const s=net.connect(P,H,()=>{s.write('READY\n');});
 let st=0,buf='';
 function ondata(d){
  if(st)return;
  buf+=d.toString('latin1');
  const i=buf.indexOf('\n'); if(i<0)return;
  const line=buf.slice(0,i), rest=buf.slice(i+1);
  if(!line.startsWith('CONNECT ')){s.destroy();return;}
  st=1; s.removeListener('data',ondata);
  const hp=line.slice(8).trim().split(':');
  const t=net.connect(+hp[1],hp[0],()=>{
    s.write('OK\n');
    if(rest.length)t.write(Buffer.from(rest,'latin1'));
    s.pipe(t);t.pipe(s);
  });
  t.on('error',()=>{try{s.write('ERR\n');}catch(e){} s.destroy();});
  s.on('error',()=>t.destroy());
  s.on('close',()=>t.destroy());
  t.on('close',()=>s.destroy());
 }
 s.on('data',ondata);
 s.on('error',()=>{});
 s.on('close',()=>{live--;setTimeout(dial,Date.now()-t0<1500?500:20);});
}
for(let i=0;i<N;i++)dial();
setInterval(()=>{},1e9);
