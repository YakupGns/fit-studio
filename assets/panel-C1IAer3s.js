var e=[`Bekliyor`,`Planlandı`,`Yolda`,`Tamamlandı`],t=[{number:101,customer:`Kafe`,job:`Filtre temizliği`,date:`2026-06-02`,amount:1200,status:3},{number:102,customer:`Apartman yönetimi`,job:`Dış ünite kontrolü`,date:`2026-06-03`,amount:2400,status:3},{number:103,customer:`Ev`,job:`Klima montajı`,date:`2026-06-04`,amount:4200,status:2},{number:104,customer:`Ofis`,job:`Su sızıntısı kontrolü`,date:`2026-06-05`,amount:1500,status:1},{number:105,customer:`Market`,job:`Fan motoru değişimi`,date:`2026-06-06`,amount:3650,status:0},{number:106,customer:`Restoran`,job:`Sezonluk bakım`,date:`2026-06-08`,amount:2800,status:1},{number:107,customer:`Ev`,job:`Kumanda değişimi`,date:`2026-06-09`,amount:850,status:0},{number:108,customer:`Atölye`,job:`Drenaj hattı temizliği`,date:`2026-06-10`,amount:1350,status:2},{number:109,customer:`Kafe`,job:`Soğutma kontrolü`,date:`2026-06-11`,amount:1750,status:0},{number:110,customer:`Ofis`,job:`Klima sökümü`,date:`2026-06-12`,amount:2100,status:1}],n=[{name:`Hava filtresi`,quantity:12,minimum:5},{name:`Drenaj hortumu`,quantity:3,minimum:5},{name:`Kondansatör`,quantity:2,minimum:4},{name:`Klima kumandası`,quantity:6,minimum:3},{name:`Fan motoru`,quantity:0,minimum:2},{name:`Dış ünite takoz seti`,quantity:8,minimum:4},{name:`Sıcaklık sensörü`,quantity:4,minimum:4}],r=new Intl.NumberFormat(`tr-TR`),i=0;function a(a){let o=`panel-demo-${++i}`,s=t.map(e=>({...e})),c=n.map(e=>({...e})),l=0,u=`date`,d=!1;a.classList.add(`panel-demo`),a.innerHTML=`
    <div class="panel-heading">
      <div><h3>Örnek Klima Servisi</h3><p>Örnek veri</p></div>
      <button type="button" data-reset>Sıfırla</button>
    </div>
    <p class="panel-summary" data-summary></p>
    <div class="panel-tabs" role="tablist" aria-label="Panel görünümleri">
      <button type="button" role="tab" id="${o}-work-tab" aria-controls="${o}-work" aria-selected="true">İş emirleri</button>
      <button type="button" role="tab" id="${o}-stock-tab" aria-controls="${o}-stock" aria-selected="false" tabindex="-1">Stok</button>
    </div>
    <p class="panel-feedback" aria-live="polite" aria-atomic="true"></p>
    <div role="tabpanel" id="${o}-work" aria-labelledby="${o}-work-tab">
      <div class="panel-filters">
        <label>İş emri ara <input type="search" placeholder="Numara, müşteri veya iş"></label>
        <label>Durum <select>
          <option value="">Tümü</option>
          ${e.map((e,t)=>`<option value="${t}">${e}</option>`).join(``)}
        </select></label>
      </div>
      <div class="panel-table" role="region" aria-labelledby="${o}-orders-caption" tabindex="0">
        <table role="table">
          <caption id="${o}-orders-caption">İş emri listesi</caption>
          <thead role="rowgroup"><tr role="row">
            <th scope="col" role="columnheader">İş emri no</th><th scope="col" role="columnheader">Müşteri türü</th><th scope="col" role="columnheader">İş</th>
            <th scope="col" role="columnheader"><button type="button" data-sort="date">Tarih <span aria-hidden="true"></span></button></th>
            <th scope="col" role="columnheader"><button type="button" data-sort="amount">Tutar <span aria-hidden="true"></span></button></th>
            <th scope="col" role="columnheader">Durum</th><th scope="col" role="columnheader">İşlem</th>
          </tr></thead>
          <tbody role="rowgroup"></tbody>
        </table>
      </div>
    </div>
    <div role="tabpanel" id="${o}-stock" aria-labelledby="${o}-stock-tab" hidden>
      <div class="panel-table" role="region" aria-labelledby="${o}-parts-caption" tabindex="0">
        <table role="table">
          <caption id="${o}-parts-caption">Parça stoku</caption>
          <thead role="rowgroup"><tr role="row">
            <th scope="col" role="columnheader">Parça</th><th scope="col" role="columnheader">Adet</th><th scope="col" role="columnheader">Asgari adet</th>
            <th scope="col" role="columnheader">Durum</th><th scope="col" role="columnheader">Adet değiştir</th>
          </tr></thead>
          <tbody role="rowgroup"></tbody>
        </table>
      </div>
      <div class="panel-shopping">
        <h4>Sipariş listesi</h4>
        <ul></ul>
        <p hidden>Sipariş gereken parça yok.</p>
      </div>
    </div>`;let f=[...a.querySelectorAll(`[role="tab"]`)],p=[...a.querySelectorAll(`[role="tabpanel"]`)],m=p[0].querySelector(`input`),h=p[0].querySelector(`select`),g=p[0].querySelector(`tbody`),_=p[1].querySelector(`tbody`),v=p[1].querySelector(`ul`),y=p[1].querySelector(`.panel-shopping p`),b=a.querySelector(`[data-summary]`),x=a.querySelector(`[aria-live]`),S=a.querySelectorAll(`[data-sort]`);function C(t=``,n){let i=m.value.trim().toLocaleLowerCase(`tr-TR`),a=s.filter(e=>(h.value===``||e.status===Number(h.value))&&`İE-${e.number} ${e.customer} ${e.job}`.toLocaleLowerCase(`tr-TR`).includes(i));a.sort((e,t)=>{let n=u===`date`?e.date.localeCompare(t.date):e.amount-t.amount;return d?n:-n});for(let e of S){let t=e.closest(`th`);e.dataset.sort===u?t.setAttribute(`aria-sort`,d?`ascending`:`descending`):t.removeAttribute(`aria-sort`)}if(g.innerHTML=a.map(t=>{let n=e[t.status+1],i=[`Planla`,`Yola çıkar`,`Tamamla`,`Tamamlandı`][t.status];return`<tr role="row">
        <th scope="row" role="rowheader">İE-${t.number}</th><td role="cell" data-label="Müşteri">${t.customer}</td><td role="cell" data-label="İş">${t.job}</td>
        <td role="cell" data-label="Tarih"><time datetime="${t.date}">${t.date.split(`-`).reverse().join(`.`)}</time></td>
        <td role="cell" data-label="Tutar" class="panel-number">${r.format(t.amount)} TL</td><td role="cell" data-label="Durum">${e[t.status]}</td>
        <td role="cell"><button type="button" data-order="${t.number}" aria-label="İE-${t.number}, ${i}"${n?``:` aria-disabled="true"`}>${i}</button></td>
      </tr>`}).join(``)||`<tr role="row"><td role="cell" colspan="7">Aramaya ve filtreye uyan iş emri yok.</td></tr>`,x.textContent=`${t}${a.length} iş emri gösteriliyor.`,n!==void 0){let e=g.querySelector(`[data-order="${n}"]`);(e??h).focus({preventScroll:!!e})}}function w(e=``){let t=_.contains(document.activeElement)?document.activeElement:null;_.innerHTML=c.map((e,t)=>`<tr role="row">
      <th scope="row" role="rowheader">${e.name}</th><td role="cell" data-label="Adet" class="panel-number">${e.quantity}</td><td role="cell" data-label="Asgari" class="panel-number">${e.minimum}</td>
      <td role="cell" data-label="Durum">${e.quantity<e.minimum?`<strong class="panel-low">Düşük stok</strong>`:`Yeterli`}</td>
      <td role="cell"><div class="panel-quantity">
        <button type="button" data-part="${t}" data-delta="-1" aria-label="${e.name}, adedi azalt"${e.quantity===0?` aria-disabled="true"`:``}>−</button>
        <button type="button" data-part="${t}" data-delta="1" aria-label="${e.name}, adedi artır">+</button>
      </div></td>
    </tr>`).join(``),v.innerHTML=c.filter(e=>e.quantity<e.minimum).map(e=>`<li>${e.name} · ${e.minimum-e.quantity} adet</li>`).join(``),y.hidden=v.childElementCount>0,x.textContent=`${e}${c.length} parça gösteriliyor.`,t&&_.querySelector(`[data-part="${t.dataset.part}"][data-delta="${t.dataset.delta}"]`)?.focus({preventScroll:!0})}function T(t=``,n){let r=s.filter(t=>t.status===e.length-1).length,i=c.filter(e=>e.quantity<e.minimum).length;b.textContent=`${s.length-r} açık iş · ${r} tamamlanan iş · ${i} düşük stoklu parça`,l===0?C(t,n):w(t)}function E(e){l=e,f.forEach((t,n)=>{let r=n===e;t.tabIndex=r?0:-1,t.setAttribute(`aria-selected`,String(r)),p[n].hidden=!r}),T(),f[e].focus()}f.forEach((e,t)=>{e.addEventListener(`click`,()=>E(t)),e.addEventListener(`keydown`,e=>{let n={ArrowLeft:1-t,ArrowRight:1-t,Home:0,End:1};Object.hasOwn(n,e.key)&&(e.preventDefault(),E(n[e.key]))})}),m.addEventListener(`input`,()=>C()),h.addEventListener(`change`,()=>C());for(let e of S)e.addEventListener(`click`,()=>{let t=e.dataset.sort===`amount`?`amount`:`date`;d=u===t?!d:t===`amount`,u=t,C()});g.addEventListener(`click`,t=>{let n=t.target.closest(`[data-order]`);if(!n||n.getAttribute(`aria-disabled`)===`true`)return;let r=s.find(e=>e.number===Number(n.dataset.order));r.status++;let i=n===document.activeElement?r.number:void 0;T(`İE-${r.number}, yeni durum ${e[r.status]}. `,i)}),_.addEventListener(`click`,e=>{let t=e.target.closest(`[data-part]`);if(!t||t.getAttribute(`aria-disabled`)===`true`)return;let n=c[Number(t.dataset.part)];n.quantity+=Number(t.dataset.delta);let r=n.quantity<n.minimum?`Düşük stok`:`Stok yeterli`;T(`${n.name}, ${n.quantity} adet. ${r}. `)}),a.querySelector(`[data-reset]`).addEventListener(`click`,()=>{s=t.map(e=>({...e})),c=n.map(e=>({...e})),m.value=``,h.value=``,u=`date`,d=!1,T(`Örnek veri sıfırlandı. `)}),T()}export{a as mountPanel};