const $=s=>document.querySelector(s),Rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
let rng=7;const NAV=[['dasbor','▦','Dasbor'],['beranda','🏠','Beranda'],['profil','👤','Profil'],['pengaturan','⚙','Pengaturan'],['pesanan','🛍','Pesanan']];
const IMGS={
 "Bakso Urat": "images/bakso-urat.jpg",
 "Bakso": "images/bakso.jpg",
 "Es Jeruk": "images/es-jeruk.jpg",
 "Es Teh Manis": "images/es-teh-manis.jpg",
 "Mie Ayam Bakso": "images/mie-ayam-bakso.jpg",
 "Mie Ayam": "images/mie-ayam.jpg",
 "Pangsit Goreng": "images/pangsit-goreng.jpg",
 "Siomay": "images/siomay.jpg"
};
const LOGO='images/logo.png';const ICON=Object.fromEntries(Object.entries(IMGS).map(([k,v])=>[k,`<img class="mp" alt="${k}" src="${v}">`]));
const now=Date.now(),mn=m=>now-m*60000;
const seed=()=>({
 menu:[{n:'Siomay',h:15000,on:1},{n:'Pangsit Goreng',h:12000,on:1},{n:'Mie Ayam',h:15000,on:1},{n:'Mie Ayam Bakso',h:18000,on:1},{n:'Es Teh Manis',h:5000,on:1},{n:'Es Jeruk',h:7000,on:1},{n:'Bakso',h:17000,on:1},{n:'Bakso Urat',h:20000,on:1}],
 orders:[
  {id:1008,nama:'Rina',tipe:'Antar',st:'baru',t:mn(3),it:[{n:'Mie Ayam',q:2},{n:'Es Teh Manis',q:2}]},
  {id:1007,nama:'Budi',tipe:'Makan di tempat',st:'diproses',t:mn(12),it:[{n:'Mie Ayam Bakso',q:1}]},
  {id:1006,nama:'Siti',tipe:'Bawa pulang',st:'siap',t:mn(25),it:[{n:'Siomay',q:2}]},
  {id:1005,nama:'Andi',tipe:'Antar',st:'selesai',t:mn(70),it:[{n:'Bakso',q:1},{n:'Es Teh Manis',q:1}]},
  {id:1004,nama:'Dewi',tipe:'Makan di tempat',st:'selesai',t:mn(110),it:[{n:'Bakso Urat',q:2}]},
  {id:1003,nama:'Joko',tipe:'Bawa pulang',st:'batal',t:mn(150),it:[{n:'Siomay',q:1}]}],
 hist:[310000,285000,402000,365000,440000,520000],
 prof:{nama:'Henri',user:'henri',email:'henri@gmail.com',alamat:'Jl.Dr.Mansyur, Medan',role:'Owner',pw:'henri123',ok:1},
 set:{buka:1,terima:1,bunyi:1,jb:'08:00',jt:'21:00'}
});
let S;try{S=JSON.parse(localStorage.getItem('bph2'))}catch(e){}if(!S||!S.orders)S=seed();
const save=()=>{try{localStorage.setItem('bph2',JSON.stringify(S))}catch(e){}};
let filter='semua',query='';
const total=o=>o.it.reduce((a,i)=>a+i.q*(S.menu.find(m=>m.n===i.n)||{h:0}).h,0);
const hari=()=>S.orders.filter(o=>o.st==='selesai').reduce((a,o)=>a+total(o),0);
const jam=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const LBL={baru:'Baru',diproses:'Diproses',siap:'Siap',selesai:'Selesai',batal:'Dibatalkan'};
const NEXT={baru:['diproses','Terima & Proses'],diproses:['siap','Tandai Siap'],siap:['selesai','Selesaikan']};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.i);toast.i=setTimeout(()=>t.classList.remove('on'),2200)}
function modal(h){$('#mb').innerHTML=h;$('#modal').classList.add('on')}
const close=()=>$('#modal').classList.remove('on');
$('#modal').onclick=e=>{if(e.target.id==='modal')close()};

function orderRow(o,act){return `<div class="ord"><div><b>#${o.id} · ${o.nama}</b> <span class="tag ${o.st}">${LBL[o.st]}</span><small>${o.it.map(i=>i.q+'× '+i.n).join(', ')}</small><small>${o.tipe} · ${jam(o.t)} · ${Rp(total(o))}</small></div>${act?`<div class="row" style="gap:8px">${NEXT[o.st]?`<button class="btn s f" data-act="next" data-id="${o.id}">${NEXT[o.st][1]}</button>`:''}${['baru','diproses'].includes(o.st)?`<button class="btn s d" data-act="cancel" data-id="${o.id}">Batalkan</button>`:''}</div>`:''}</div>`}

const V={
beranda(){const a=S.orders.filter(o=>['baru','diproses','siap'].includes(o.st));
 return `<h1>Halo, ${S.prof.nama}! 👋</h1><p class="sub">Toko Anda sedang <b style="color:${S.set.buka?'#3fcf86':'var(--red)'}">${S.set.buka?'BUKA':'TUTUP'}</b> · jam ${S.set.jt?S.set.jb+' – '+S.set.jt:''}</p>
 <div class="grid"><div class="stat"><span>Pesanan masuk</span><b>${S.orders.length}</b><em>hari ini</em></div><div class="stat"><span>Perlu diproses</span><b>${a.length}</b><em>pesanan aktif</em></div><div class="stat"><span>Pendapatan</span><b>${Rp(hari())}</b><em>pesanan selesai</em></div></div>
 <div class="card"><h3>Pesanan aktif <button class="btn s f" data-act="new">+ Pesanan baru</button></h3>${a.length?a.map(o=>orderRow(o,1)).join(''):'<div class="empty">Tidak ada pesanan aktif 🎉</div>'}</div>
 <div class="card"><h3>Ketersediaan menu</h3>${S.menu.map((m,i)=>`<div class="mi"><span>${ICON[m.n]||'🍽'} ${m.n} <small style="color:var(--mt)">· ${Rp(m.h)}</small></span><span class="row" style="gap:10px"><small style="color:var(--mt)">${m.on?'Tersedia':'Habis'}</small><button class="sw ${m.on?'on':''}" data-act="menu" data-id="${i}" aria-label="toggle"></button></span></div>`).join('')}</div>`},
dasbor(){const n=rng,ser=(()=>{if(n==7)return[...S.hist,hari()].map(v=>Math.round(v/1000));let s=n*7919;const r=()=>(s=(s*9301+49297)%233280)/233280;const a=Array.from({length:n},(_,i)=>Math.round(250+110*Math.sin(i/4)+r()*130+i));a[n-1]=Math.round(hari()/1000);return a})();
 const W=560,H=250,L=42,B=30,T=14,R=16,iw=W-L-R,ih=H-T-B,step=Math.max(50,Math.ceil(Math.max(...ser)/4/50)*50),top=step*4,X=i=>L+i*iw/(n-1),Y=v=>T+ih-v/top*ih;
 let p='M'+X(0)+' '+Y(ser[0]);for(let i=1;i<n;i++){const m=(X(i-1)+X(i))/2;p+=`C${m} ${Y(ser[i-1])} ${m} ${Y(ser[i])} ${X(i)} ${Y(ser[i])}`}
 const lab=i=>{const dt=new Date(now-(n-1-i)*864e5);return n==7?dt.toLocaleDateString('id-ID',{weekday:'short'}):dt.toLocaleDateString('id-ID',{day:'numeric',month:'short'})},k=n==7?1:n==30?6:15;
 const grid=[0,1,2,3,4].map(i=>`<line x1="${L}" x2="${W-R}" y1="${Y(i*step)}" y2="${Y(i*step)}" stroke="var(--bd)"/><text x="${L-8}" y="${Y(i*step)+4}" text-anchor="end" font-size="11" fill="var(--mt)">${i*step}</text>`).join('');
 const xl=ser.map((_,i)=>(i%k==0||i==n-1)&&(n==7||n-1-i>=k/2||i==n-1)?`<text x="${X(i)}" y="${H-8}" text-anchor="middle" font-size="11" fill="var(--mt)">${lab(i)}</text>`:'').join('');
 const dots=n<=10?ser.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="var(--gold)"/>`).join(''):'';
 const base={'Mie Ayam':128,'Mie Ayam Bakso':96,'Siomay':72,'Bakso':60,'Bakso Urat':45,'Pangsit Goreng':40,'Es Teh Manis':50,'Es Jeruk':30},c={...base};S.orders.forEach(o=>{if(o.st!=='batal')o.it.forEach(i=>c[i.n]=(c[i.n]||0)+i.q)});
 const tot=Object.values(c).reduce((a,b)=>a+b,0),tp=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const pc=(v,b)=>Math.round((v-b)/b*100),sc=(ic,l,v,b)=>{const x=pc(typeof v=='number'?v:0,b);return ''};
 const nO=S.orders.length,nR=hari(),nC=new Set(S.orders.map(o=>o.nama)).size,card=(ic,l,txt,v,b)=>{const x=pc(v,b);return `<div class="sc"><div class="ic">${ic}</div><div><span>${l}</span><b>${txt}</b><div class="${x>=0?'up':'dn'}">${x>=0?'↑ +':'↓ '}${x}%</div></div></div>`};
 const ST={baru:'Menunggu',diproses:'Diproses',siap:'Siap',selesai:'Selesai',batal:'Batal'};
 const tgl=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 return `<div class="wel"><div><h1>Selamat Datang, ${S.prof.nama}!</h1><p class="sub" style="margin:4px 0 0">Berikut ringkasan aktivitas di Bakso Pak Henri hari ini.</p><svg class="wav" viewBox="0 0 70 10"><path d="M0 5Q9 -2 18 5T36 5T54 5T70 5" fill="none" stroke="var(--gold)" stroke-width="2.5"/></svg></div><div class="dp">📅 ${tgl} ⌄</div></div>
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${card('🛍','Total Pesanan Hari Ini',nO,nO,5)}${card('🪙','Total Pendapatan',Rp(nR),nR,50000)}${card('👥','Pelanggan Hari Ini',nC,nC,5)}</div>
 <div class="two"><div class="card"><h3><span>📊 Grafik Penjualan <small style="color:var(--mt);font-weight:400">(ribu Rp)</small></span><div class="seg">${[7,30,90].map(v=>`<button class="${n==v?'on':''}" data-act="rng" data-id="${v}">${v} Hari</button>`).join('')}</div></h3><svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block">${grid}<path d="${p}L${X(n-1)} ${T+ih}L${X(0)} ${T+ih}Z" fill="var(--gold)" fill-opacity=".2"/><path d="${p}" fill="none" stroke="var(--gold)" stroke-width="2.5"/>${dots}${xl}</svg></div>
 <div class="card"><h3>👑 Menu Terlaris</h3>${tp.map(([m,q],i)=>`<div class="tp"><span class="rk ${i?'':'g'}">${i+1}</span><div class="ri" style="padding:0"><div class="th">${ICON[m]||'🍽'}</div><div><b style="font-weight:500">${m}</b><br><small style="color:var(--mt)">${q} porsi</small></div></div><span class="pt">${Math.round(q/tot*100)}%</span></div>`).join('')}</div></div>
 <div class="card"><h3><span>📋 Pesanan Terbaru</span><button class="btn s" onclick="location.hash='pesanan'">Lihat Semua →</button></h3><div class="tw"><table class="t"><tr><th>No. Pesanan</th><th>Menu</th><th>Jumlah</th><th>Total</th><th>Status</th><th>Waktu</th></tr>${S.orders.slice(0,4).map(o=>`<tr><td>#P${String(o.id).padStart(5,'0')}</td><td>${o.it[0].n}${o.it.length>1?' +'+(o.it.length-1)+' lainnya':''}</td><td>${o.it.reduce((a,i)=>a+i.q,0)}</td><td>${Rp(total(o))}</td><td><span class="tag s-${o.st}">${ST[o.st]}</span></td><td>${jam(o.t)}</td></tr>`).join('')}</table></div></div>`},
dasborLama(){const d=[...S.hist,hari()],mx=Math.max(...d,1),days=['','','','','','','Hari ini'].map((_,i)=>i==6?'Hari ini':new Date(now-(6-i)*864e5).toLocaleDateString('id-ID',{weekday:'short'}));
 const cnt={};S.orders.filter(o=>o.st!=='batal').forEach(o=>o.it.forEach(i=>cnt[i.n]=(cnt[i.n]||0)+i.q));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]),tm=top[0]?top[0][1]:1;
 const sel=S.orders.filter(o=>o.st==='selesai');const avg=sel.length?Math.round(hari()/sel.length):0;
 return `<h1>Dasbor</h1><p class="sub">Ringkasan penjualan toko Anda.</p>
 <div class="grid"><div class="stat"><span>Pendapatan hari ini</span><b>${Rp(hari())}</b></div><div class="stat"><span>Pendapatan 7 hari</span><b>${Rp(d.reduce((a,b)=>a+b,0))}</b></div><div class="stat"><span>Rata-rata / pesanan</span><b>${Rp(avg)}</b></div><div class="stat"><span>Dibatalkan</span><b>${S.orders.filter(o=>o.st==='batal').length}</b></div></div>
 <div class="card"><h3>Pendapatan 7 hari terakhir</h3><div class="chart">${d.map((v,i)=>`<div class="bar"><span>${Math.round(v/1000)}rb</span><div style="height:${v/mx*78}%"></div>${days[i]}</div>`).join('')}</div></div>
 <div class="card"><h3>Menu terlaris</h3>${top.length?top.map(([n,q])=>`<div style="margin-bottom:14px">${ICON[n]||'🍽'} ${n} <b style="float:right">${q} porsi</b><div class="pg"><div style="width:${q/tm*100}%"></div></div></div>`).join(''):'<div class="empty">Belum ada data</div>'}</div>
 <div class="card"><h3>Status pesanan</h3><div class="row">${Object.keys(LBL).map(s=>`<span class="tag ${s}">${LBL[s]}: ${S.orders.filter(o=>o.st===s).length}</span>`).join('')}</div></div>`},
pesanan(){const L=S.orders.filter(o=>(filter==='semua'||o.st===filter)&&(!query||(o.nama+o.id+o.it.map(i=>i.n).join()).toLowerCase().includes(query)));
 return `<h1>Pesanan</h1><p class="sub">Kelola semua pesanan pelanggan.</p>
 <div class="tabs">${['semua',...Object.keys(LBL)].map(s=>`<button class="tab ${filter===s?'on':''}" data-act="flt" data-id="${s}">${s==='semua'?'Semua':LBL[s]}</button>`).join('')}<button class="btn s f" style="margin-left:auto" data-act="new">+ Pesanan baru</button></div>
 <div class="card">${query?`<p class="sub" style="margin:0 0 8px">Hasil pencarian: “${query}”</p>`:''}${L.length?L.map(o=>orderRow(o,1)).join(''):'<div class="empty">Tidak ada pesanan.</div>'}</div>`},
profil(){const p=S.prof;return `<h1>Profil Pengguna</h1><p class="sub">Kelola informasi akun Anda di sini.</p>
 <div class="card"><div class="row"><img class="av" src="${LOGO}" alt="Logo"><div style="flex:1;min-width:180px"><h2 style="margin:0 0 6px;font-size:28px">${p.nama}</h2><div>📍 ${p.alamat.split(',')[0]}</div><div>✉ ${p.email}</div></div><button class="btn" data-act="editp">✎ Ubah Profil</button></div></div>
 <div class="card"><h3>👤 Informasi Akun</h3>${[['Nama Lengkap',p.nama],['Username',p.user],['Email',p.email],['Alamat',p.alamat],['Role',p.role]].map(([k,v])=>`<div class="kv"><span>${k}</span><b style="font-weight:500">${v}</b></div>`).join('')}</div>
 <div class="card"><h3>🛡 Keamanan Akun</h3><div class="kv"><span>Password</span><div class="row" style="justify-content:space-between"><b>${'•'.repeat(10)}</b><button class="btn s" data-act="pw">Ubah Password →</button></div></div><div class="kv"><span>Verifikasi Akun</span><div><span class="tag siap">✔ Terverifikasi</span></div></div></div>`},
pengaturan(){const s=S.set,sw=(k,l,d)=>`<div class="mi"><span>${l}<br><small style="color:var(--mt)">${d}</small></span><button class="sw ${s[k]?'on':''}" data-act="set" data-id="${k}"></button></div>`;
 return `<h1>Pengaturan</h1><p class="sub">Atur toko dan preferensi Anda.</p>
 <div class="card"><h3>Operasional Toko</h3>${sw('buka','Toko buka','Tampilkan toko sebagai buka di web pelanggan')}${sw('terima','Terima pesanan online','Matikan jika dapur sedang penuh')}${sw('bunyi','Notifikasi pesanan baru','Munculkan pemberitahuan saat ada pesanan')}
 <div class="row" style="margin-top:14px"><div style="flex:1"><label>Jam buka</label><input class="f" type="time" id="jb" value="${s.jb}"></div><div style="flex:1"><label>Jam tutup</label><input class="f" type="time" id="jt" value="${s.jt}"></div></div><button class="btn f" data-act="jam">Simpan jam</button></div>
 <div class="card"><h3>Harga Menu</h3>${S.menu.map((m,i)=>`<div class="mi"><span>${ICON[m.n]||'🍽'} ${m.n}</span><input class="f" style="width:140px;margin:0" type="number" min="0" step="500" value="${m.h}" data-act="hrg" data-id="${i}"></div>`).join('')}</div>
 <div class="card"><h3>Data</h3><p class="sub" style="margin-top:0">Kembalikan semua data ke contoh awal.</p><button class="btn d" data-act="reset">Reset data</button></div>`}
};

function right(){const p=S.prof;return `<div class="pc"><img class="av sm" style="margin:0 auto 10px" src="${LOGO}" alt="Logo"><b>${p.nama}</b><div style="color:var(--mt);margin-top:6px">📍 ${p.alamat.split(',')[0]}</div></div>
 <h3 style="margin:0 0 6px">Pesanan Terkini</h3>${S.orders.slice(0,4).map(o=>`<div class="ri"><div class="th">${ICON[o.it[0].n]||'🍽'}</div><div><b>${o.it[0].n}</b><br><small style="color:var(--mt)">${o.it[0].q} Porsi · ${o.nama}</small></div></div>`).join('')}`}

function route(){const r=(location.hash||'#dasbor').slice(1);const k=V[r]?r:'beranda';
 $('#nav').innerHTML=NAV.map(([id,ic,l])=>`<button class="nv ${id===k?'on':''}" onclick="location.hash='${id}'"><i>${ic}</i>${l}</button>`).join('');
 $('#view').innerHTML=V[k]();$('#right').innerHTML=right();scrollTo(0,0)}
function draw(){const y=scrollY;const r=(location.hash||'#dasbor').slice(1);$('#view').innerHTML=V[V[r]?r:'beranda']();$('#right').innerHTML=right();scrollTo(0,y)}
addEventListener('hashchange',route);

$('#q').oninput=e=>{query=e.target.value.trim().toLowerCase();filter='semua';if(location.hash!=='#pesanan')location.hash='pesanan';else draw()};
$('#bell').onclick=()=>{const n=S.orders.filter(o=>o.st==='baru').length;toast(n?`🔔 ${n} pesanan baru menunggu`:'Tidak ada pesanan baru')};
$('#th').onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).colorScheme==='dark';r.dataset.theme=d?'light':'dark'};

function newOrder(){modal(`<h3 style="margin-top:0">Pesanan baru</h3><label>Nama pelanggan</label><input class="f" id="on" placeholder="Nama"><label>Tipe</label><select class="f" id="ot"><option>Makan di tempat</option><option>Bawa pulang</option><option>Antar</option></select>
 ${S.menu.filter(m=>m.on).map((m,i)=>`<div class="mi"><span style="display:flex;align-items:center">${ICON[m.n]}<span>${m.n}<br><small style="color:var(--mt)">${Rp(m.h)}</small></span></span><div class="qty"><button data-act="q" data-id="${m.n}" data-d="-1">−</button><b id="qq${i}" class="qv" data-n="${m.n}">0</b><button data-act="q" data-id="${m.n}" data-d="1">+</button></div></div>`).join('')}
 <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" data-act="x">Batal</button><button class="btn f" data-act="save">Simpan</button></div>`)}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.tagName==='INPUT')return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='x')close();else if(a==='rng'){rng=+id;draw()}
 else if(a==='next'){const o=S.orders.find(o=>o.id==id);o.st=NEXT[o.st][0];save();draw();toast('Pesanan #'+id+' → '+LBL[o.st])}
 else if(a==='cancel'){if(confirm('Batalkan pesanan #'+id+'?')){S.orders.find(o=>o.id==id).st='batal';save();draw();toast('Pesanan dibatalkan')}}
 else if(a==='flt'){filter=id;draw()}
 else if(a==='menu'){const m=S.menu[id];m.on=m.on?0:1;save();draw();toast(m.n+(m.on?' tersedia':' ditandai habis'))}
 else if(a==='set'){S.set[id]=S.set[id]?0:1;save();draw()}
 else if(a==='jam'){S.set.jb=$('#jb').value;S.set.jt=$('#jt').value;save();toast('Jam operasional disimpan')}
 else if(a==='reset'){if(confirm('Reset semua data?')){S=seed();save();route();toast('Data direset')}}
 else if(a==='logout'){if(confirm('Keluar dari akun?'))toast('Anda telah keluar (mode demo)')}
 else if(a==='new'){if(!S.set.terima)return toast('Penerimaan pesanan sedang dimatikan');newOrder()}
 else if(a==='q'){const el=[...document.querySelectorAll('.qv')].find(x=>x.dataset.n===id);el.textContent=Math.max(0,+el.textContent+ +b.dataset.d)}
 else if(a==='save'){const it=[...document.querySelectorAll('.qv')].filter(x=>+x.textContent>0).map(x=>({n:x.dataset.n,q:+x.textContent}));
  if(!it.length)return toast('Pilih minimal satu menu');
  const o={id:Math.max(1000,...S.orders.map(o=>o.id))+1,nama:$('#on').value.trim()||'Pelanggan',tipe:$('#ot').value,st:'baru',t:Date.now(),it};S.orders.unshift(o);save();close();draw();toast('Pesanan #'+o.id+' dibuat')}
 else if(a==='editp'){const p=S.prof;modal(`<h3 style="margin-top:0">Ubah Profil</h3>${[['nama','Nama Lengkap'],['user','Username'],['email','Email'],['alamat','Alamat']].map(([k,l])=>`<label>${l}</label><input class="f" id="p_${k}" value="${p[k]}">`).join('')}<div class="row" style="justify-content:flex-end"><button class="btn" data-act="x">Batal</button><button class="btn f" data-act="sp">Simpan</button></div>`)}
 else if(a==='sp'){const v={};for(const k of['nama','user','email','alamat'])v[k]=$('#p_'+k).value.trim();
  if(Object.values(v).some(x=>!x))return toast('Semua kolom wajib diisi');if(!/^\S+@\S+\.\S+$/.test(v.email))return toast('Format email tidak valid');Object.assign(S.prof,v);save();close();route();toast('Profil diperbarui')}
 else if(a==='pw'){modal(`<h3 style="margin-top:0">Ubah Password</h3><label>Password lama</label><input class="f" type="password" id="pw0"><label>Password baru (min. 6 karakter)</label><input class="f" type="password" id="pw1"><label>Ulangi password baru</label><input class="f" type="password" id="pw2"><div class="row" style="justify-content:flex-end"><button class="btn" data-act="x">Batal</button><button class="btn f" data-act="spw">Simpan</button></div>`)}
 else if(a==='spw'){if($('#pw0').value!==S.prof.pw)return toast('Password lama salah');if($('#pw1').value.length<6)return toast('Password baru minimal 6 karakter');if($('#pw1').value!==$('#pw2').value)return toast('Konfirmasi password tidak cocok');S.prof.pw=$('#pw1').value;save();close();toast('Password berhasil diubah')}
});
document.addEventListener('change',e=>{if(e.target.dataset.act==='hrg'){S.menu[e.target.dataset.id].h=Math.max(0,+e.target.value||0);save();toast('Harga disimpan')}});
$('#lgo').innerHTML=`<img src="${LOGO}" alt="Bakso Pak Henri">`;
route();
