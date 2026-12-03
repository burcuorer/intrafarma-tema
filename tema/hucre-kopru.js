/* =====================================================================
   hucre.html köprüsü (eski uygulamadan önce, <head> içinde yüklenir)
   - Açık temayı sabitler (eski CSS'in koyu mod kuralları devreye girmez).
   - Üst sayfaya (iframe sahibi) şunları bildirir:
       {if:'yukseklik', h}  içerik yüksekliği (iframe boyu buna göre ayarlanır)
       {if:'tam', acik}     Pro/giriş kapısı tam ekran açıldı/kapandı (html.stage-full)
   - Üst sayfadan şunları alır:
       {if:'dil', dil}      dili değiştir (eski uygulamanın dil düğmesine tıklar)
       {if:'kapi'}          sağlık çalışanı giriş kapısını aç (IF.openGate)
   Eski uygulamanın koduna dokunmaz; yalnız onun düğmelerini ve IF nesnesini kullanır.
   ===================================================================== */
(function(){
  var D=document.documentElement;
  D.setAttribute('data-theme','light');
  var ust=window.parent!==window?window.parent:null;
  function gonder(m){if(ust)try{ust.postMessage(m,location.origin);}catch(e){}}

  /* tam ekran durumu */
  var tam=false;
  new MutationObserver(function(){
    var t=D.classList.contains('stage-full');
    if(t!==tam){tam=t;gonder({if:'tam',acik:t});}
  }).observe(D,{attributes:true,attributeFilter:['class']});

  /* yükseklik */
  function olc(){var h=document.getElementById('hucre');if(h&&!tam)gonder({if:'yukseklik',h:Math.ceil(h.getBoundingClientRect().height)});}
  addEventListener('load',function(){
    olc();
    var h=document.getElementById('hucre');
    if(h&&window.ResizeObserver)new ResizeObserver(olc).observe(h);
    /* hücre modülü sayfa kaydırılınca yüklenir; iframe içinde hemen yükle */
    if(window.IF&&IF.loadCell)setTimeout(function(){IF.loadCell();},300);
  });

  /* üst sayfadan gelen istekler */
  addEventListener('message',function(e){
    if(e.origin!==location.origin||!e.data||typeof e.data!=='object')return;
    var m=e.data;
    if(m.if==='dil'){
      var b=document.querySelector('.pub-top [data-lang="'+String(m.dil).replace(/[^a-z]/g,'')+'"]');
      if(b&&window.IF&&IF.lang!==m.dil)b.click();
    }else if(m.if==='kapi'){
      if(window.IF&&IF.openGate)IF.openGate();
    }
  });
})();
