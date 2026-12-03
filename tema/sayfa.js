/* =====================================================================
   Intrafarma tema · ortak sayfa betiği
   - Üst menü ve alt bilgiyi kurar (WordPress'te header.php / footer.php olur).
   - Dil: ?dil=xx → localStorage 'if_lang' (eski uygulamayla ortak) → tr.
     Arapça'da <html dir="rtl">. Dil değişince 'if:dil' olayı yayınlanır.
   - Veri yardımcıları: ürünler, ürün grupları (eksen), branşlar (tema/veri.js).
   ===================================================================== */
(function(){
var V=window.IFV,T=window.IFT,D=document.documentElement;
var sayfa=D.getAttribute('data-sayfa')||'';

/* ---------- dil ---------- */
function ilkDil(){
  var q=new URLSearchParams(location.search).get('dil');
  if(q&&T.m[q])return q;
  try{var s=localStorage.getItem('if_lang');if(s&&T.m[s])return s;}catch(e){}
  return 'tr';
}
var dil=ilkDil();
function t(k,v){var s=(T.m[dil]&&T.m[dil][k])||T.m.tr[k]||k;if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function uygula(){
  D.lang=dil;D.dir=dil==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=t(e.getAttribute('data-t'));});
  document.querySelectorAll('[data-tp]').forEach(function(e){e.setAttribute('placeholder',t(e.getAttribute('data-tp')));});
  document.querySelectorAll('[data-ta]').forEach(function(e){e.setAttribute('aria-label',t(e.getAttribute('data-ta')));});
  var sec=document.getElementById('dilSec');if(sec)sec.value=dil;
}
function dilDegis(l){
  if(!T.m[l]||l===dil)return;dil=l;
  try{localStorage.setItem('if_lang',l);}catch(e){}
  var u=new URL(location.href);if(u.searchParams.has('dil')){u.searchParams.set('dil',l);history.replaceState(null,'',u);}
  uygula();document.dispatchEvent(new CustomEvent('if:dil',{detail:l}));
}

/* ---------- veri ---------- */
var TRM={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u','&':'-ve-'};
function slug(s){return String(s).toLocaleLowerCase('tr').replace(/[çğıöşüâîû&]/g,function(c){return TRM[c];}).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
var URUN=V.urunler.filter(function(p){return !p.gz;}).map(function(p,i){
  return {ad:p.n,a:p.a,xa:p.xa||[],ca:(p.ca&&p.ca.length?p.ca:(V.eksenBrans[p.a]||[])),slug:p.k||slug(p.n),
          acik:[5,6,7].indexOf(p.a)>=0,i:i};});
var BRANS_SLUG=V.brans.tr.map(slug), EKSEN_SLUG=V.eksen.tr.map(slug);
function eksenAd(i){return (V.eksen[dil]||V.eksen.en)[i]||'';}
function bransAd(i){return (V.brans[dil]||V.brans.en)[i]||'';}
function urunGrupta(p,a){return p.a===a||p.xa.indexOf(a)>=0;}
function urunBul(s){for(var i=0;i<URUN.length;i++)if(URUN[i].slug===s)return URUN[i];return null;}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* ---------- sağlık çalışanı onayı (oturum boyunca) ---------- */
function onayli(){try{return sessionStorage.getItem('if_hcp')==='1';}catch(e){return false;}}
function onayla(){try{sessionStorage.setItem('if_hcp','1');}catch(e){}}

/* ---------- ikonlar ---------- */
var IK={
  kilit:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>',
  gorsel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
  ara:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  belge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  ok:'<span class="ok" aria-hidden="true">→</span>'
};
function yerTutucu(ek,oran){return '<div class="yer-tutucu'+(ek?' '+ek:'')+'"'+(oran?' style="--oran:'+oran+'"':'')+' role="img" aria-label="'+esc(t('gorsel_yer'))+'"><span>'+IK.gorsel+'<b data-t="gorsel_yer">'+esc(t('gorsel_yer'))+'</b></span></div>';}

/* ---------- üst menü ---------- */
function ustMenu(){
  var h=document.getElementById('ust');if(!h)return;
  var L=[['brans','brans.html','nav_brans'],['urunler','urunler.html','nav_urunler'],['uretim','index.html#uretim','nav_uretim'],['iletisim','#iletisim','nav_iletisim']];
  var opt=T.diller.map(function(l){return '<option value="'+l+'" lang="'+l+'">'+l.toUpperCase()+' · '+T.ad[l]+'</option>';}).join('');
  h.innerHTML='<a class="atla" href="#icerik">Ana içerik</a><div class="taslak" data-t="taslak"></div>'+
   '<div class="ust-menu"><div class="kap">'+
    '<a class="logo" href="index.html" data-ta="ana_sayfa"><img src="tema/logo.png" alt="Intrafarma" width="170" height="28"></a>'+
    '<nav class="ana-nav" id="anaNav" data-ta="menu">'+L.map(function(x){return '<a href="'+x[1]+'"'+(sayfa===x[0]?' aria-current="page"':'')+' data-t="'+x[2]+'"></a>';}).join('')+'</nav>'+
    '<div class="ust-sag">'+
     '<label class="gizli-etiket" for="dilSec" data-t="dil"></label><select class="dil-sec" id="dilSec">'+opt+'</select>'+
     '<a class="pro-dugme" href="index.html#pro" id="proDugme">'+IK.kilit+'<span data-t="pro_giris"></span></a>'+
     '<button class="menu-ac" type="button" id="menuAc" aria-expanded="false" aria-controls="anaNav" data-t="menu"></button>'+
    '</div></div></div>';
  document.getElementById('dilSec').addEventListener('change',function(e){dilDegis(e.target.value);});
  var m=document.getElementById('menuAc'),n=document.getElementById('anaNav');
  m.addEventListener('click',function(){var a=n.classList.toggle('acik');m.setAttribute('aria-expanded',a);});
}

/* ---------- alt bilgi ---------- */
function altBilgi(){
  var f=document.getElementById('alt');if(!f)return;
  f.className='alt-bilgi';f.id='iletisim';
  f.innerHTML='<div class="kap"><div class="ust">'+
   '<div><a class="logo" href="index.html" data-ta="ana_sayfa"><img src="tema/logo.png" alt="Intrafarma" width="170" height="28"></a><p data-t="ft_p"></p></div>'+
   '<div><h2 data-t="ft_sayfalar"></h2><ul><li><a href="index.html" data-t="ana_sayfa"></a></li><li><a href="brans.html" data-t="nav_brans"></a></li><li><a href="urunler.html" data-t="nav_urunler"></a></li><li><a href="index.html#pro" data-t="ft_pro"></a></li></ul></div>'+
   '<div><h2 data-t="nav_iletisim"></h2><ul><li>adres@ornek · +90 000 000 00 00</li><li><a href="#" data-t="ft_yasal"></a></li><li><a href="stil-rehberi.html" data-t="ft_stil"></a></li></ul></div>'+
   '</div><div class="alt"><span data-t="ft_haklar"></span><span class="vurgu" data-t="taslak"></span></div></div>';
}

/* ---------- ürün kartı (urunler, brans, detay sayfalarında ortak) ---------- */
function urunKart(p){
  return '<a class="kart urun-kart" href="urun-detay.html?u='+encodeURIComponent(p.slug)+'">'+
    yerTutucu('yer-tutucu--kucuk')+
    (p.acik?'<span class="rozet rozet--acik">'+esc(t('acik_urun'))+'</span>':'<span class="rozet">'+IK.kilit+esc(t('kilit'))+'</span>')+
    '<div class="govde"><span class="grup">'+esc(eksenAd(p.a))+'</span><h3>'+esc(p.ad)+'</h3>'+
    '<span class="alt"><span>'+esc(t('incele'))+'</span>'+IK.ok+'</span></div></a>';
}

/* ---------- sayaç animasyonu (data-say="9") ---------- */
function sayac(){
  var az=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-say]').forEach(function(e){
    var hedef=+e.getAttribute('data-say'),pad=e.getAttribute('data-say').length;
    function yaz(n){e.textContent=String(n).padStart(pad,'0');}
    if(az||!('IntersectionObserver' in window)){yaz(hedef);return;}
    yaz(0);
    var io=new IntersectionObserver(function(g){if(!g[0].isIntersecting)return;io.disconnect();
      var t0=performance.now(),sure=1100;
      (function ad(n){var k=Math.min(1,(n-t0)/sure);yaz(Math.round(hedef*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(ad);})(t0);
    },{threshold:.6});io.observe(e);
  });
}

window.IFS={t:t,urunKart:urunKart,sayac:sayac,dil:function(){return dil;},dilDegis:dilDegis,uygula:uygula,esc:esc,slug:slug,ik:IK,yerTutucu:yerTutucu,
  urunler:URUN,eksenSayisi:V.eksen.tr.length,bransSayisi:V.brans.tr.length,eksenAd:eksenAd,bransAd:bransAd,
  bransSlug:BRANS_SLUG,eksenSlug:EKSEN_SLUG,eksenBrans:V.eksenBrans,urunGrupta:urunGrupta,urunBul:urunBul,onayli:onayli,onayla:onayla};

ustMenu();altBilgi();uygula();
})();
