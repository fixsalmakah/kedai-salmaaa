const baca=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}};
let data=baca("ks_order",[]),tukar=baca("ks_tukar",{});
const simpan=()=>{try{localStorage.setItem("ks_order",JSON.stringify(data));localStorage.setItem("ks_tukar",JSON.stringify(tukar))}catch(e){alert("Penyimpanan gagal.")}render()};
const el=(tag,isi)=>{const e=document.createElement(tag);if(isi)e.textContent=isi;return e};
const pilih=(list,val,fn)=>{const s=el("select");list.forEach(x=>s.append(new Option(x)));s.value=val;s.onchange=()=>fn(s.value);return s};
$("mode").value=localStorage.getItem("ks_status")||"auto";
$("mode").onchange=()=>localStorage.setItem("ks_status",$("mode").value);
$("tambah").onclick=()=>{
 const t=$("teks").value,a=r=>(t.match(r)||[])[1]?.trim();
 const id=a(/Nomor Pesanan:\s*(KS-\S+)/),wa=a(/WhatsApp:\s*(.+)/),total=a(/Total pembayaran:\s*Rp\s*([\d.]+)/);
 if(!id||!wa||!total)return alert("Format pesan tidak dikenali.");
 if(data.some(o=>o.id===id))return alert("Pesanan ini sudah dicatat.");
 data.unshift({id,wa:wa.replace(/\D/g,"").replace(/^0/,"62"),total:+total.replace(/\./g,""),teks:t,status:"Pending",bayar:"Belum dicek",catatan:""});
 $("teks").value="";simpan();
};
function render(){
 const lunas=data.filter(o=>o.bayar==="Terkonfirmasi"&&o.status!=="Dibatalkan");
 $("ringkas").textContent=`Produk aktif: ${PRODUK.length}\nPesanan: ${data.length}\nPending: ${data.filter(o=>o.status==="Pending").length}\nTransaksi terkonfirmasi: ${lunas.length}\nPenjualan: ${rp(lunas.reduce((a,o)=>a+o.total,0))}`;
 $("list").replaceChildren(...data.map(o=>{
  const a=el("article"),d=el("details"),n=el("input");
  d.append(el("summary",`${o.id} · ${rp(o.total)}`),el("pre",o.teks));
  n.value=o.catatan;n.placeholder="Catatan pemeriksaan";n.onchange=()=>{o.catatan=n.value;simpan()};
  a.append(d,el("label","Status pesanan"),pilih(["Pending","Diproses","Selesai","Dibatalkan"],o.status,v=>{o.status=v;simpan()}),
   el("label","Pembayaran (cek manual)"),pilih(["Belum dicek","Terkonfirmasi","Ditolak"],o.bayar,v=>{o.bayar=v;simpan()}),el("label","Catatan"),n);
  return a;
 }));
 const s={};lunas.filter(o=>o.total>=15000).forEach(o=>s[o.wa]=(s[o.wa]||0)+1);
 $("stamp").replaceChildren(...Object.entries(s).map(([wa,j])=>{
  const sisa=j-(tukar[wa]||0)*10,p=el("p",`${wa}: ${sisa} stamp `);
  if(sisa>=10){const b=el("button","Tukar hadiah");b.className="btn";b.onclick=()=>{tukar[wa]=(tukar[wa]||0)+1;simpan()};p.append(b)}
  return p;
 }));
}
render();
