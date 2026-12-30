{
const LOGO='data:image/png;base64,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', KEY='spkl-v1', $=i=>document.getElementById(i);
const W=841.89,H=595.28,L=29;
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const NOTES=['Proses penandatanganan SPKL oleh pemberi Tugas (minimal Asisten Manajer/G3 atau Manajer/G4) dilakukan paling lambat pada hari kerja berikutnya (H+3)','Penyerahan SPKL ke SIM dilakukan maksimal 2 hari kerja (HK+2) pada minggu berikutnya lengkap dg ttd manager pemberi tugas & dan Tim MI','Maksimal jam lembur sesuai dengan ketentuan yang berlaku','Jam lembur untuk 1 jam pertama diperhitungkan setelah karyawan melaksanakan kerja lembur \u226560 menit (1 jam).','Apabila karyawan datang terlambat pada hari lembur maka lemburnya tidak dapat diperhitungkan','Pembayaran lembur bersamaan dengan pembayaran gaji bulan berikutnya'];
const newRow=()=>({tgl:'',masuk:'',mulai:'',tugas:[],urgensi:'',pemberi:'',jabpemberi:''});
const blank=()=>({nama:'',nik:'',jabatan:'',satker:'',user:'',spv:'',rows:[newRow()]});
let S=blank(),before=null;
/* T menyimpan TTD selama halaman terbuka saja (tidak ditulis ke penyimpanan browser): kunci -> {src,w,h} */
let T={},potret='',tahap='isi',buka='',pesan={};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---- data pegawai, dibaca dari data-pegawai.js ---- */
const rata=t=>String(t).trim().replace(/\s+/g,' '),kecil=t=>rata(t).toLowerCase();
function bacaCsv(t){
  t=t.replace(/^\uFEFF/,'').trim();const kepala=t.split(/\r?\n/)[0],p=[';','\t',','].find(x=>kepala.includes(x))||',',baris=[[]];let v='',q=false;
  const sel=()=>{baris[baris.length-1].push(rata(v));v=''};
  for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){v+='"';i++}else q=false}else v+=c}else if(c==='"')q=true;else if(c===p)sel();else if(c==='\n'){sel();baris.push([])}else v+=c}
  sel();const h=baris.shift().map(kecil),kol=(...n)=>h.findIndex(x=>n.includes(x)),a=kol('nik'),b=kol('nama tko','nama'),c=kol('jabatan'),d=kol('satker','satuan kerja');
  return a<0||b<0?[]:baris.filter(x=>x[a]&&x[b]).map(x=>({nik:x[a],nama:x[b],jabatan:x[c]||'',satker:x[d]||''}));
}
const PEG=bacaCsv(typeof DATA_PEGAWAI==='string'?DATA_PEGAWAI:'');
const cari=t=>{const q=kecil(t);if(!q)return[];const pas=PEG.filter(p=>kecil(p.nama)===q||kecil(p.nik)===q);if(pas.length)return pas;const w=q.split(' ');return PEG.filter(p=>w.every(x=>kecil(p.nama).includes(x)))};
/* selesai=false saat masih mengetik: hanya nama lengkap yang langsung dipakai */
function cekPegawai(selesai){
  const a=cari(S.nama),q=kecil(S.nama),pas=a.length===1&&(kecil(a[0].nama)===q||kecil(a[0].nik)===q),e=$('cek');let t='',bad=false;
  if(a.length===1&&(pas||selesai)){Object.assign(S,a[0]);t='Ditemukan di data pegawai.'}
  else{S.nik=S.jabatan=S.satker='';
    if(!PEG.length){t='Data pegawai belum terbaca. Periksa data-pegawai.js.';bad=true}
    else if(q&&selesai){bad=true;t=!a.length?'Nama ini tidak ada di data pegawai. Periksa ejaannya.':a.every(p=>kecil(p.nama)===kecil(a[0].nama))?'Nama ini dipakai '+a.length+' pegawai. Ketik NIK-nya.':'Ada '+a.length+' nama yang cocok: '+a.slice(0,5).map(p=>p.nama).join(', ')+(a.length>5?', dan lainnya':'')+'. Pilih salah satu.'}}
  e.textContent=t;e.className='hint'+(bad?' bad':'');
  ['nik','jabatan','satker'].forEach(k=>$(k).value=S[k]);if(selesai||pas)$('nama').value=S.nama;
}

/* ---- daftar tugas mengikuti jabatan (lihat pengaturan.js) ---- */
const daftar=()=>{const j=kecil(S.jabatan),k=Object.keys(TUGAS),a=j&&(k.find(x=>kecil(x)===j)||k.find(x=>kecil(x)===j.replace(/\s*\d+$/,'')));return a?TUGAS[a]:[]};
let tampil=null;
/* ganti jabatan: tugas dari daftar jabatan lama dilepas, tugas yang ditulis sendiri tetap */
function sesuaikan(){
  if(S.jabatan===tampil)return;
  if(S.jabatan){const d=daftar();S.rows.forEach(r=>r.tugas=r.tugas.filter(t=>t.m||d.some(x=>x[0]===t.u)))}
  drawRows(1);
}

/* ---- hitungan ---- */
const jam=s=>{s=String(s).trim();let m=s.match(/^(\d{1,2})[:.,](\d{2})$/)||s.match(/^(\d{1,2})(\d{2})$/)||s.match(/^(\d{1,2})()$/);if(!m)return null;const h=+m[1],n=+(m[2]||0);return h<24&&n<60?h*60+n:null};
const fmt=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const rapi=s=>{const m=jam(s);return m===null?s.trim():fmt(m)};
const angka=n=>String(Math.round(n*100)/100).replace('.',',');
/* tiap tugas terpilih disimpan sebagai {u: uraian, d: durasi dalam jam}, urut sesuai pencentangan */
const mnt=d=>{d=String(d).trim();const m=d.match(/^(\d{1,2}):([0-5]\d)$/);if(m)return+m[1]*60+ +m[2];return/^\d{1,2}([.,]\d{1,2})?$/.test(d)?Math.round(d.replace(',','.')*60):0};
const menit=r=>r.tugas.reduce((a,t)=>a+mnt(t.d),0);
const jumlah=r=>menit(r)?angka(menit(r)/60):'';
const selesai=r=>{const a=jam(r.mulai);return a!==null&&menit(r)?fmt((a+menit(r))%1440):''};
const slot=r=>{let a=jam(r.mulai);return r.tugas.map(t=>{const m=mnt(t.d);if(a===null||!m)return'';const s=fmt(a%1440)+' - '+fmt((a+m)%1440);a+=m;return s})};
const tgl=s=>{const p=s.split('-').map(Number);return p.length===3&&p[0]?new Date(p[0],p[1]-1,p[2]):null};
const hari=s=>{const d=tgl(s);return d?HARI[d.getDay()]:''};
const tanggal=s=>{const d=tgl(s);return d?d.getDate()+' '+BLN[d.getMonth()]+' '+d.getFullYear():''};
const kosong=r=>Object.values(r).every(v=>!v.length);

/* ---- tata letak surat: satu daftar gambar, dipakai pratinjau dan PDF ---- */
let ukur=null;
const bersih=s=>String(s).replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2010-\u2015]/g,'-').replace(/\u2022/g,'-').replace(/\u2026/g,'...').replace(/\t/g,' ').normalize('NFC').replace(/[^\n\x20-\x7e\xa0-\xff\u2265]/g,c=>{const b=c.normalize('NFD')[0];return /[\x20-\x7e]/.test(b)?b:''});
const gaya=(b,i)=>b?'bold':i?'italic':'normal';
const lebar=(s,b,i,z=9)=>{ukur.setFont('helvetica',gaya(b,i));ukur.setFontSize(z);return ukur.getTextWidth(s.replace(/\u2265/g,'>'))};
const pecah=(s,w,b,i)=>{ukur.setFont('helvetica',gaya(b,i));ukur.setFontSize(9);return ukur.splitTextToSize(bersih(s).replace(/\u2265/g,'>'),w)};
function susun(){
  const pages=[];let o,y;
  const text=(s,x,y,f={})=>{if(!s)return;const w=lebar(s,f.b,f.i,f.z);if(f.c)x-=w/2;o.push({k:'t',s,x,y,w,z:f.z||9,b:f.b,i:f.i})};
  const line=(x1,y1,x2,y2)=>o.push({k:'l',x1,y1,x2,y2});
  const muat=(s,x,y,w,f={})=>{s=bersih(s);let z=9;while(z>6&&lebar(s,f.b,f.i,z)>w)z-=.25;text(s,x,y,{...f,z})};
  /* TTD diperkecil sesuai ruang dan diletakkan di tengah */
  const cap=(t,x,y,w,h)=>{const k=Math.min(w/t.w,h/t.h),a=t.w*k,b=t.h*k;o.push({k:'i',src:t.src,x:x+(w-a)/2,y:y+(h-b)/2,w:a,h:b})};
  const page=()=>{o=[];pages.push(o)};
  const cw=[23.9,45.5,71,49.6,37.8,42.6,42.5,198.5,141.8,134],X=[L];cw.forEach(w=>X.push(X[X.length-1]+w));
  const R=X[10],mid=i=>(X[i]+X[i+1])/2;
  const head=()=>{
    const t=y,b=y+42;
    line(L,t,R,t);line(L,b,R,b);line(X[4],t+21,X[6],t+21);
    X.forEach((x,i)=>line(x,i===5?t+21:t,x,b));
    const h=(i,ls,y0)=>ls.forEach((s,n)=>text(s,mid(i),y0+n*11,{c:1}));
    h(0,['No'],t+24);h(1,['Hari'],t+24);h(2,['Tanggal'],t+24);h(3,['Jam','Masuk','Kantor'],t+13);
    text('Waktu Lembur',(X[4]+X[6])/2,t+13,{c:1});h(4,['Mulai'],t+34);h(5,['Selesai'],t+34);h(6,['Jumlah','Jam'],t+18);
    h(7,['Uraian Tugas'],t+24);h(8,['Nama Lengkap Pemberi','Tugas/Penanggung Jawab'],t+18);h(9,['Tanda Tangan Pemberi','Tugas/Penanggung Jawab'],t+18);
    y=b;
  };
  page();
  o.push({k:'i',x:33,y:18,w:36.3,h:57});
  const JUDUL='SURAT PERINTAH KERJA LEMBUR (SPKL)',tw=lebar(JUDUL,1,0,11);
  text(JUDUL,W/2,50,{b:1,c:1,z:11});line(W/2-tw/2,52,W/2+tw/2,52);
  [['Nama TKO',S.nama],['NIK',S.nik],['Jabatan',S.jabatan],['Satuan Kerja',S.satker]].forEach(([a,v],n)=>{const q=92+n*14;text(a,L,q);text(':',95,q);muat(v,104,q,600)});
  y=148;head();
  const rows=S.rows.filter(r=>!kosong(r));if(!rows.length)rows.push(newRow());
  rows.forEach((r,n)=>{
    const ls=[],sl=slot(r);
    r.tugas.forEach((t,k)=>pecah((sl[k]?sl[k]+' - ':'')+t.u,cw[7]-10).forEach(s=>ls.push(s)));
    let ug=-1;if(r.urgensi.trim()){if(ls.length)ls.push('');ug=ls.length;pecah('Urgensi: '+r.urgensi.trim().replace(/\s+/g,' '),cw[7]-13).forEach(s=>ls.push(s))}
    const nm=[r.pemberi,r.jabpemberi].filter(v=>v.trim()).flatMap(v=>pecah(v.trim(),cw[8]-10));
    for(let z=0;z===0||z<ls.length;z+=44){
      const lp=ls.slice(z,z+44),h=Math.max(24,Math.max(lp.length,z?0:nm.length)*11+9);
      if(y+h>H-28){page();y=30;head()}
      const c=y+h/2+3,blok=(a,x,f)=>a.forEach((s,k)=>text(s,x,c+(k-(a.length-1)/2)*11,f));
      if(!z){
        text((n+1)+'.',L+5,c);text(hari(r.tgl),mid(1),c,{c:1});text(tanggal(r.tgl),mid(2),c,{c:1});
        [[3,rapi(r.masuk)],[4,rapi(r.mulai)],[5,selesai(r)],[6,jumlah(r)]].forEach(([i,s])=>muat(s,mid(i),c,cw[i]-6,{c:1}));
        blok(nm,mid(8),{c:1});
      }
      lp.forEach((s,k)=>{const q=c+(k-(lp.length-1)/2)*11,x=X[7]+5,U='Urgensi:';
        if(z+k===ug){text(U,x,q,{b:1});text(s.slice(U.length).trim(),x+lebar(U+' ',1),q)}else text(s,x,q)});
      X.forEach(x=>line(x,y,x,y+h));y+=h;line(L,y,R,y);
    }
  });
  /* bagian penutup tidak boleh terpotong antarhalaman */
  const nl=NOTES.map(s=>pecah(s,R-520,0,1)),nh=14+nl.reduce((a,l)=>a+l.length*10.5,0);
  if(y+24+Math.max(nh,122)>H-20){page();y=30}
  y+=15;text('Demikian Surat Perintah Kerja Lembur ini dibuat dan untuk dilaksanakan dengan sebaik-baiknya dengan penuh rasa tanggung jawab.',L,y);
  y+=8;const A=[L,199,341,487],b=y+120;
  line(L,y,487,y);line(L,b,487,b);line(L,y+24,487,y+24);line(L,y+12,199,y+12);line(341,y+12,487,y+12);A.forEach(x=>line(x,y,x,b));
  const m=n=>(A[n]+A[n+1])/2;
  text('Mengetahui,',m(0),y+9,{b:1,c:1});muat(MENGETAHUI.find(v=>v.nama===S.user)?.jabatan||'(diisikan oleh user)',m(0),y+21,A[1]-A[0]-10,{b:1,c:1});text('TKO Pelaksana Lembur',m(1),y+15,{b:1,c:1});
  text('Diterima oleh,',m(2),y+9,{b:1,c:1});text('Supervisor PT.SIM',m(2),y+21,{b:1,c:1});
  const tahu=MENGETAHUI.find(v=>v.nama===S.user);
  [tahu?null:'',S.nama,S.spv].forEach((v,n)=>v!==null&&muat(v.trim()?'( '+v.trim()+' )':'('+'.'.repeat(46)+')',m(n),b-12,A[n+1]-A[n]-10,{c:1}));
  if(tahu){
    const nm=bersih(tahu.nama),mw=A[1]-A[0]-10;let z=9;while(z>6&&lebar(nm,1,0,z)>mw)z-=.25;const w=lebar(nm,1,0,z);
    text(nm,m(0),b-20,{b:1,c:1,z});line(m(0)-w/2,b-18.5,m(0)+w/2,b-18.5);muat(tahu.pangkat||'',m(0),b-8,mw,{c:1});
  }
  if(T.tko)cap(T.tko,A[1]+12,y+28,A[2]-A[1]-24,68);
  let q=y+9;text('Keterangan:',496,q,{i:1});q+=11;
  nl.forEach((ls,n)=>{text((n+1)+'.',496,q,{i:1});ls.forEach(s=>{
    /* tanda >= tidak ada di font standar PDF: digambar sebagai > bergaris bawah */
    const p=n===3?s.indexOf('>60'):-1;text(s,518,q,{i:1});
    if(p>=0){const x=518+lebar(s.slice(0,p),0,1);line(x+.3,q+1.2,x+4.8,q+1.2)}
    q+=10.5})});
  if(pages.length>1)pages.forEach((g,n)=>{o=g;const s='Halaman '+(n+1)+' dari '+pages.length;text(s,R-lebar(s,0,0,8),H-12,{z:8})});
  return pages;
}
const svg=(ops,n)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pratinjau SPKL halaman ${n+1}" font-family="Arial,Helvetica,'Liberation Sans',sans-serif" fill="#000">`+ops.map(p=>p.k==='l'?`<path d="M${p.x1} ${p.y1}L${p.x2} ${p.y2}" stroke="#000" stroke-width=".7"/>`:p.k==='i'?`<image href="${p.src||LOGO}" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"/>`:`<text x="${p.x}" y="${p.y}" font-size="${p.z}"${p.b?' font-weight="700"':''}${p.i?' font-style="italic"':''}${p.s.trim().length>1?` textLength="${p.w}" lengthAdjust="spacingAndGlyphs"`:''}>${esc(p.s)}</text>`).join('')+'</svg>';
function pdf(){
  const d=new jspdf.jsPDF({orientation:'landscape',unit:'pt',format:'a4',compress:true});
  d.setProperties({title:'Surat Perintah Kerja Lembur (SPKL)',subject:bersih(S.nama)});d.setLineWidth(.6);
  susun().forEach((ops,n)=>{if(n)d.addPage();ops.forEach(p=>{
    if(p.k==='l')d.line(p.x1,p.y1,p.x2,p.y2);
    else if(p.k==='i')d.addImage(p.src||LOGO,'PNG',p.x,p.y,p.w,p.h,p.src?'ttd'+Object.values(T).findIndex(t=>t.src===p.src):'logo','FAST');
    else{d.setFont('helvetica',gaya(p.b,p.i));d.setFontSize(p.z);d.text(p.s,p.x,p.y)}})});
  return d.output('blob');
}

/* ---- form ---- */
function catatan(r){
  if(['masuk','mulai'].some(k=>r[k]&&jam(r[k])===null))return['Jam belum benar. Contoh: 17:30.',1];
  if(r.tugas.some(t=>!mnt(t.d)))return['Durasi tugas belum benar. Contoh: 1,5 atau 0:45.',1];
  const m=menit(r),a=jam(r.mulai);if(!m)return['',0];if(m>1440)return['Total durasi lebih dari 24 jam.',1];
  if(m<60)return['Kurang dari 60 menit, jadi belum diperhitungkan sebagai lembur (Keterangan no. 4).',1];
  return a!==null&&a+m>=1440?['Selesai dihitung pada hari berikutnya.',0]:['',0];
}
const kotak=(id,u,d)=>`<span class="du"><input id="${id}" data-du="${esc(u)}" inputmode="decimal" maxlength="5" aria-label="Durasi dalam jam: ${esc(u)}" value="${esc(d)}"> jam</span>`;
function drawRows(jaga){
  const lama=jaga?[...$('rows').querySelectorAll('details')].map(d=>d.open):[],D=daftar();tampil=S.jabatan;
  $('rows').innerHTML=S.rows.map((r,i)=>{const f=(k,l,x='')=>`<label>${l}<input id="${k}-${i}" data-r="${i}" data-f="${k}" value="${esc(k==='jumlah'?jumlah(r):k==='selesai'?selesai(r):r[k])}" ${x}></label>`,t='inputmode="numeric" maxlength="5" placeholder="00:00"';
    return `<div class="row"><div class="rh"><h3>Lembur ${i+1}<span id="hari-${i}"></span></h3><button type="button" class="link" data-copy="${i}">Salin</button><button type="button" class="link" data-del="${i}" ${S.rows.length<2?'hidden':''}>Hapus</button></div>
    <details class="pick" data-r="${i}" ${!r.tugas.length||lama[i]?'open':''}><summary id="sum-${i}"></summary><div class="isi">
    <div class="man"><label>Tulis tugas sendiri<input id="mu-${i}" maxlength="160" placeholder="Uraian tugas"></label><label>Durasi (jam)<input id="md-${i}" inputmode="decimal" maxlength="5" value="1"></label><button type="button" data-tambah="${i}">Tambah</button></div><p class="err" id="me-${i}" role="alert"></p>
    ${r.tugas.filter(t=>!D.some(x=>x[0]===t.u)).map((t,n)=>`<div class="tk" data-u="${esc(t.u)}"><span class="nm">${esc(t.u)} <small></small></span>${kotak('dm-'+i+'-'+n,t.u,t.d)}<button type="button" class="link" data-lepas="${esc(t.u)}">Hapus</button></div>`).join('')}
    <fieldset><legend>${D.length?'Atau pilih dari daftar '+esc(S.jabatan)+', boleh lebih dari satu':S.jabatan?'Belum ada daftar tugas untuk jabatan '+esc(S.jabatan)+'.':'Isi nama TKO dulu untuk melihat daftar tugas sesuai jabatannya.'}</legend>${D.map(([u,d],n)=>{const p=r.tugas.find(t=>t.u===u);return`<div class="tk" data-u="${esc(u)}" data-std="${angka(d)}"><label><input type="checkbox" id="tugas-${i}-${n}" data-cu="${esc(u)}"${p?' checked':''}><span>${esc(u.replace(/\.$/,''))} <small></small></span></label>${kotak('dur-'+i+'-'+n,u,p?p.d:angka(d))}</div>`}).join('')}</fieldset></div></details>
    <label>Urgensi<textarea id="urgensi-${i}" data-r="${i}" data-f="urgensi" rows="2" maxlength="300" placeholder="Mengapa tugas ini harus dikerjakan lembur">${esc(r.urgensi)}</textarea></label>
    <div class="t">${f('tgl','Tanggal','type="date"')}${f('masuk','Jam masuk',t)}${f('mulai','Mulai',t)}${f('selesai','Selesai','readonly tabindex="-1"')}${f('jumlah','Jumlah jam','readonly tabindex="-1"')}</div><p class="hint" id="note-${i}"></p>
    <div class="g">${f('pemberi','Nama pemberi tugas/penanggung jawab')}${f('jabpemberi','Jabatan pemberi tugas')}</div></div>`}).join('');
}
function kurang(){
  const m=[];let id='';const add=(t,x)=>{m.push(t);id=id||x};
  [['nama','Nama TKO']].forEach(([k,l])=>S[k].trim()||add(l,k));
  if(S.nama.trim()&&!S.nik)add('Nama TKO yang sesuai data pegawai','nama');
  if(S.rows.every(kosong))add('Data lembur','sum-0');
  S.rows.forEach((r,i)=>{if(kosong(r))return;
    const a=[['tugas','uraian tugas'],['urgensi','urgensi'],['tgl','tanggal'],['masuk','jam masuk'],['mulai','jam mulai'],['pemberi','nama pemberi tugas'],['jabpemberi','jabatan pemberi tugas']].filter(([k])=>k==='tugas'?!r.tugas.length||r.tugas.some(t=>!mnt(t.d)):k==='masuk'||k==='mulai'?jam(r[k])===null:!r[k].trim());
    if(a.length)add(`Lembur ${i+1} (${a.map(x=>x[1]).join(', ')})`,(a[0][0]==='tugas'?'sum':a[0][0])+'-'+i)});
  if(!S.user)add('Mengetahui','user');
  return{m,id};
}

/* ---- tanda tangan ---- */
/* hanya TKO yang TTD di form; kolom lain dibiarkan kosong untuk TTD setelah dicetak */
const penanda=()=>[{k:'tko',peran:'TKO pelaksana lembur',nama:S.nama}];
function drawSlots(){
  $('slots').innerHTML=penanda().map((p,i)=>{const t=T[p.k],b=(a,l,c='')=>`<button type="button" class="${c}" data-a="${a}" data-i="${i}">${l}</button>`;
    return `<div class="sg"><h3>${esc(p.nama)}<br><small class="hint">${esc(p.peran)}</small></h3>`+
    (t?`<img src="${t.src}" alt="TTD ${esc(p.nama)}"><div class="acts">${b('hapus','Hapus TTD')}</div>`:buka===p.k?`<canvas id="pad" width="1000" height="400" aria-label="Area gambar TTD ${esc(p.nama)}"></canvas><div class="acts">${b('simpan','Pakai TTD ini','main')}${b('ulang','Ulangi')}${b('batal','Batal')}</div>`:`<div class="acts">${b('gambar','Gambar TTD')}${b('upload','Upload TTD')}</div>`)+
    `<p class="err" role="alert">${esc(pesan[p.k]||'')}</p></div>`}).join('');
  if($('pad')){siapPad($('pad'));$('pad').closest('.sg').scrollIntoView({block:'nearest'})}
}
function siapPad(c){
  const g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle='#111';g.lineWidth=6;let a=null,t=null;
  const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
  c.onpointerdown=e=>{if(!e.isPrimary||e.button)return;e.preventDefault();c.setPointerCapture(e.pointerId);a=t=at(e);g.beginPath();g.arc(a[0],a[1],3,0,7);g.fill()};
  c.onpointermove=e=>{if(!a)return;for(const v of(e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])){const p=at(v),m=[(a[0]+p[0])/2,(a[1]+p[1])/2];g.beginPath();g.moveTo(...t);g.quadraticCurveTo(...a,...m);g.stroke();a=p;t=m}};
  c.onpointerup=c.onpointercancel=()=>{if(a){g.beginPath();g.moveTo(...t);g.lineTo(...a);g.stroke()}a=null};
}
/* buang tepi kosong; null bila tidak ada goresan */
function pangkas(c){
  const g=c.getContext('2d'),W=c.width,H=c.height,d=g.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1-x0<12&&y1-y0<12)return null;
  x0=Math.max(0,x0-4);y0=Math.max(0,y0-4);x1=Math.min(W-1,x1+4);y1=Math.min(H-1,y1+4);
  const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,-x0,-y0);return{src:o.toDataURL('image/png'),w:o.width,h:o.height};
}
/* foto TTD: kertas dibuat transparan memakai terang kertas di sekitar tiap titik, jadi bayangan ikut hilang */
function bersihkan(img){
  const k=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas'),W=c.width=Math.max(1,Math.round(img.naturalWidth*k)),H=c.height=Math.max(1,Math.round(img.naturalHeight*k)),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(img,0,0,W,H);const im=g.getImageData(0,0,W,H),d=im.data;let tembus=0;for(let i=3;i<d.length;i+=4)if(d[i]<200)tembus++;
  if(tembus<W*H*.05){
    const B=Math.max(24,Math.round(Math.max(W,H)/14)),nx=Math.ceil(W/B),ny=Math.ceil(H/B),bg=[],L=i=>.3*d[i]+.59*d[i+1]+.11*d[i+2];
    for(let v=0;v<ny;v++)for(let u=0;u<nx;u++){const a=[];for(let y=v*B;y<Math.min(H,v*B+B);y+=2)for(let x=u*B;x<Math.min(W,u*B+B);x+=2)a.push(L((y*W+x)*4));a.sort((p,q)=>p-q);bg.push(a[Math.floor(a.length*.8)]||255)}
    const G=(u,v)=>bg[Math.max(0,Math.min(ny-1,v))*nx+Math.max(0,Math.min(nx-1,u))];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,fx=x/B-.5,fy=y/B-.5,u=Math.floor(fx),v=Math.floor(fy),p=fx-u,q=fy-v,b=Math.max(30,(G(u,v)*(1-p)+G(u+1,v)*p)*(1-q)+(G(u,v+1)*(1-p)+G(u+1,v+1)*p)*q);d[i+3]=255*Math.max(0,Math.min(1,((b-L(i))/b-.14)/.22))}
    g.putImageData(im,0,0);
  }
  return pangkas(c);
}
let tujuan='';
$('slots').addEventListener('click',e=>{const{a,i}=e.target.dataset;if(!a)return;const k=penanda()[i].k;pesan={};
  if(a==='upload'){tujuan=k;$('berkas').value='';$('berkas').click();return}
  if(a==='ulang'){const c=$('pad');c.getContext('2d').clearRect(0,0,c.width,c.height);return}
  if(a==='simpan'){const t=pangkas($('pad'));if(!t){e.target.closest('.sg').querySelector('.err').textContent='TTD belum digambar.';return}T[k]=t;buka=''}
  if(a==='gambar')buka=k;if(a==='batal')buka='';if(a==='hapus')delete T[k];
  drawSlots();refresh()});
$('berkas').onchange=e=>{const f=e.target.files[0],k=tujuan;if(!f)return;const u=URL.createObjectURL(f),img=new Image();pesan={};
  const gagal=t=>{pesan={[k]:t};drawSlots()};
  img.onerror=()=>{URL.revokeObjectURL(u);gagal('Gambar tidak bisa dibuka. Pakai file PNG atau JPG.')};
  img.onload=()=>{let t=null;try{t=bersihkan(img)}catch(x){console.error(x)}URL.revokeObjectURL(u);if(!t)return gagal('TTD tidak terbaca di gambar ini. Coba foto yang lebih terang di kertas polos.');T[k]=t;if(buka===k)buka='';drawSlots();refresh()};
  img.src=u};
function pindah(t){tahap=t;buka='';pesan={};const y=t==='ttd';$('form').hidden=$('next').hidden=$('fresh').hidden=$('clear').hidden=$('info').hidden=y;$('ttd').hidden=$('dl').hidden=$('back').hidden=!y;$('undo').hidden=true;$('msg').textContent='';if(y)drawSlots();refresh();scrollTo(0,0);if(y)$('ttdh').focus({preventScroll:true})}
$('next').onclick=()=>{if(!draf())return;const{m,id}=kurang();if(m.length){$('msg').textContent='Lengkapi dulu data yang belum diisi.';$(id).focus();return}pindah('ttd')};
$('back').onclick=()=>pindah('isi');
function refresh(){
  const kini=JSON.stringify(S);if(kini!==potret&&Object.keys(T).length){T={};$('msg').textContent='Isian berubah, jadi TTD sebelumnya dihapus. Silakan TTD lagi.'}potret=kini;
  S.rows.forEach((r,i)=>{const[n,bad]=catatan(r),e=$('note-'+i);e.textContent=n;e.className='hint'+(bad?' bad':'');$('hari-'+i).textContent=r.tgl?', '+hari(r.tgl):'';
    ['masuk','mulai'].forEach(k=>$(k+'-'+i).setAttribute('aria-invalid',!!r[k]&&jam(r[k])===null&&document.activeElement!==$(k+'-'+i)));
    $('sum-'+i).textContent=r.tugas.length?'Uraian tugas: '+r.tugas.length+' dipilih, '+(jumlah(r)||0)+' jam':'Uraian tugas: belum dipilih';
    const sl=slot(r);document.querySelectorAll(`details[data-r="${i}"] .tk`).forEach(e=>{const x=r.tugas.findIndex(t=>t.u===e.dataset.u);e.querySelector('.du').hidden=x<0;e.querySelector('small').textContent=x<0?'('+e.dataset.std+' jam)':sl[x]||'(urutan ke-'+(x+1)+')'});
    $('selesai-'+i).value=selesai(r);$('jumlah-'+i).value=jumlah(r)});
  $('tko').value=S.nama;
  const t=S.rows.reduce((a,r)=>a+(parseFloat(jumlah(r).replace(',','.'))||0),0);$('total').textContent=t?'Total '+angka(t)+' jam':'';
  const y=tahap==='ttd',m=y?penanda().filter(p=>!T[p.k]).map(p=>p.nama):kurang().m;$('miss').textContent=y?(m.length?'TKO belum TTD.':'TKO sudah TTD.'):m.length?'Belum diisi: '+m.join('; ')+'.':'Semua data sudah terisi.';
  if(ukur)$('pages').innerHTML=susun().map(svg).join('');
  try{localStorage.setItem(KEY,kini)}catch{}
}
$('user').innerHTML='<option value="">Pilih nama</option>'+MENGETAHUI.map(v=>`<option value="${esc(v.nama)}">${esc(v.nama)} - ${esc(v.jabatan)}</option>`).join('');
/* isian tersimpan dicocokkan lagi, supaya selalu memakai data pegawai terbaru */
function muatPegawai(){const p=PEG.find(p=>p.nik===S.nik&&kecil(p.nama)===kecil(S.nama));if(p){Object.assign(S,p);['nama','nik','jabatan','satker'].forEach(k=>$(k).value=S[k]);$('cek').textContent='Ditemukan di data pegawai.';$('cek').className='hint'}else cekPegawai(true)}
$('daftar').innerHTML=PEG.map(p=>`<option value="${esc(p.nama)}">${esc(p.nik)} - ${esc(p.jabatan)}</option>`).join('');
function all(){document.querySelectorAll('[data-k]').forEach(e=>e.value=S[e.dataset.k]);muatPegawai();tampil=null;sesuaikan();drawRows();refresh()}
function ganti(next,msg){before=JSON.stringify(S);S=next;all();$('msg').textContent=msg;$('undo').hidden=false}
$('form').addEventListener('submit',e=>e.preventDefault());
$('form').addEventListener('input',e=>{$('msg').textContent='';const{k,f,cu,du}=e.target.dataset,r=e.target.dataset.r??e.target.closest('details')?.dataset.r,w=S.rows[r];
  if(cu!==undefined){const std=e.target.closest('.tk').dataset.std;if(e.target.checked)w.tugas.push({u:cu,d:std});else w.tugas=w.tugas.filter(t=>t.u!==cu);e.target.closest('.tk').querySelector('.du input').value=std}
  else if(du!==undefined){const t=w.tugas.find(t=>t.u===du);if(t)t.d=e.target.value}
  else if(k){S[k]=e.target.value;if(k==='nama'){cekPegawai(false);sesuaikan()}}else if(f&&f in w)w[f]=e.target.value;
  refresh()});
$('form').addEventListener('focusout',e=>{const{r,f}=e.target.dataset;if(['masuk','mulai'].includes(f)&&S.rows[r]){S.rows[r][f]=e.target.value=rapi(e.target.value)}if(f)setTimeout(refresh)});
$('nama').addEventListener('change',()=>{cekPegawai(true);sesuaikan();refresh()});
function tambah(i){
  const u=rata($('mu-'+i).value),d=$('md-'+i).value.trim(),r=S.rows[i],err=t=>{$('me-'+i).textContent=t;return false};
  if(!u){$('mu-'+i).focus();return err('Tulis uraian tugasnya dulu.')}
  if(!mnt(d)){$('md-'+i).focus();return err('Durasi belum benar. Contoh: 1,5 atau 0:45.')}
  if(r.tugas.some(t=>kecil(t.u)===kecil(u)))return err('Tugas ini sudah dipilih.');
  const a=daftar().find(x=>kecil(x[0])===kecil(u));r.tugas.push(a?{u:a[0],d}:{u,d,m:1});drawRows(1);refresh();return true;
}
/* tugas yang sudah ditulis tetapi belum ditekan Tambah ikut dimasukkan */
const draf=()=>S.rows.every((r,i)=>{if(!$('mu-'+i).value.trim()||tambah(i))return true;$('sum-'+i).parentElement.open=true;$('mu-'+i).focus();return false});
$('rows').addEventListener('input',e=>{const m=e.target.id.match(/^m[ud]-(\d+)$/);if(m)$('me-'+m[1]).textContent=''});
$('rows').addEventListener('keydown',e=>{const m=e.target.id?.match(/^m[ud]-(\d+)$/);if(m&&e.key==='Enter'){e.preventDefault();if(tambah(+m[1]))$('mu-'+m[1]).focus()}});
$('rows').addEventListener('click',e=>{const{copy,del,tambah:tb,lepas}=e.target.dataset;
  if(tb!==undefined){if(tambah(+tb))$('mu-'+tb).focus();return}
  if(lepas!==undefined){const r=S.rows[e.target.closest('details').dataset.r];r.tugas=r.tugas.filter(t=>t.u!==lepas);drawRows(1);refresh();return}
  if((copy??del)!==undefined&&!draf())return;
  if(copy!==undefined){const i=+copy,r=structuredClone(S.rows[i]),d=tgl(r.tgl);if(d){d.setDate(d.getDate()+1);r.tgl=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}S.rows.splice(i+1,0,r);all();$('tgl-'+(i+1)).focus()}
  if(del!==undefined){const n=structuredClone(S);n.rows.splice(+del,1);ganti(n,'Lembur '+(+del+1)+' dihapus.')}});
$('add').onclick=()=>{if(!draf())return;S.rows.push(newRow());all();$('tgl-'+(S.rows.length-1)).focus()};
$('fresh').onclick=()=>ganti({...S,rows:[newRow()]},'Siap untuk SPKL baru.');
$('clear').onclick=()=>ganti(blank(),'Semua isian dikosongkan.');
$('undo').onclick=()=>{S=JSON.parse(before);all();$('undo').hidden=true;$('msg').textContent='Isian dikembalikan.'};
$('dl').onclick=()=>{
  const b=$('dl');b.disabled=true;$('undo').hidden=true;$('msg').textContent='Menyiapkan PDF...';
  try{
    const data=pdf(),d=S.rows.map(r=>r.tgl).filter(Boolean).sort()[0]||'',filename=['SPKL',S.nama.trim().replace(/[^\p{L}\d]+/gu,'_'),d].filter(Boolean).join('_')+'.pdf';
    const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)
    $('msg').textContent='PDF dibuat: '+filename;
  }catch(e){console.error(e);$('msg').textContent='PDF belum terunduh. Coba tekan Unduh PDF sekali lagi.'}
  finally{b.disabled=false}
};
if(window.jspdf)ukur=new jspdf.jsPDF({unit:'pt'});else{$('dl').disabled=$('next').disabled=true;$('msg').textContent='Komponen PDF gagal dimuat. Pastikan jspdf.umd.min.js ada di folder yang sama dengan index.html.'}
const pakai=d=>{if(d&&Array.isArray(d.rows)&&d.rows.length){
  S=blank();for(const k in S)if(k!=='rows'&&typeof d[k]==='string')S[k]=d[k];
  if(!MENGETAHUI.some(v=>v.nama===S.user))S.user='';
  S.rows=d.rows.map(x=>{const r=newRow();for(const k in r)if(k!=='tugas'&&typeof x[k]==='string')r[k]=x[k];
    r.tugas=[].concat(x.tugas||[]).map(t=>typeof t==='string'?{u:t}:t).filter(t=>t&&t.u).map(t=>({u:String(t.u),d:String(t.d??1),...(t.m?{m:1}:{})}));return r})}};
try{pakai(JSON.parse(localStorage.getItem(KEY)))}catch{}
all();
}
