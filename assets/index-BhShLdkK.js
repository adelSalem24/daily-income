(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=document.querySelector(`#app`),t=`daily-income-records`,n=function(){try{return JSON.parse(localStorage.getItem(t)||`{}`)}catch{return{}}}();function r(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function i(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function a(e){return new Intl.DateTimeFormat(`ar`,{weekday:`long`,day:`numeric`,month:`long`}).format(i(e))}function o(e){return new Intl.NumberFormat(`ar`,{maximumFractionDigits:2}).format(e)}var s=r(new Date),c=s,l=``;function u(){let d=i(c),f=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay()),p=new Date(f.getFullYear(),f.getMonth(),f.getDate()+7),m=function(e,t){return Object.entries(n).reduce((n,[r,i])=>r>=e&&r<t?n+Number(i):n,0)}(r(f),r(p)),h=c.slice(0,7),g=Object.entries(n).reduce((e,[t,n])=>t.startsWith(h)?e+Number(n):e,0),_=g*.5,v=g*.25,y=g*.25,b=Number(n[c]||0),x=Object.entries(n).sort(([e],[t])=>t.localeCompare(e)).slice(0,7);e.innerHTML=`
    <main class="page">
      <header class="header">
        <div class="logo">د</div>
        <span>متابعة الدخل</span>
      </header>

      <section class="intro">
        <p class="eyebrow">حساب بسيط لدخلك</p>
        <h1>دخلي اليومي</h1>
        <p class="subtitle">سجّل المبلغ اللي خذيته، وشوف مجموعك.</p>
      </section>

      <section class="daily-card">
        <span>دخل التاريخ المختار</span>
        <strong>${o(b)}</strong>
        <small>${a(c)}</small>
      </section>

      <section class="totals">
        <article class="total-card">
          <span>مجموع الأسبوع</span>
          <strong>${o(m)}</strong>
          <small>من الأحد إلى السبت</small>
        </article>
        <article class="total-card">
          <span>مجموع الشهر</span>
          <strong>${o(g)}</strong>
          <small>حسب الشهر المختار</small>
        </article>
      </section>
<section class="allocation">
  <h2>تقسيم دخل الشهر</h2>
  <p class="allocation-note">حسب مجموع دخل الشهر المختار</p>

  <div class="allocation-row">
    <span>السيارة <small>50٪</small></span>
    <strong>${o(_)}</strong>
  </div>

  <div class="allocation-row">
    <span>المصاريف <small>25٪</small></span>
    <strong>${o(v)}</strong>
  </div>

  <div class="allocation-row">
    <span>استخدام شخصي <small>25٪</small></span>
    <strong>${o(y)}</strong>
  </div>
</section>
      <form class="entry-card" id="incomeForm">
        <h2>سجّل دخلك</h2>

        <label for="entryDate">التاريخ</label>
        <input id="entryDate" type="date" value="${c}" required>

        <label for="amount">المبلغ</label>
        <input
          id="amount"
          type="number"
          min="0"
          step="0.01"
          inputmode="decimal"
          placeholder="اكتب المبلغ"
          value="${n[c]??``}"
          required
        >

        <button type="submit">حفظ المبلغ</button>
        <p class="message">${l}</p>
      </form>

      <section class="history">
        <h2>آخر الإدخالات</h2>
        ${x.length?`<ul>${x.map(([e,t])=>`
                    <li>
                      <span>${a(e)}</span>
                      <strong>${o(Number(t))}</strong>
                      <button type="button" class="delete-record" data-date="${e}">
  حذف
</button>
                    </li>
                  `).join(``)}</ul>`:`<p class="empty">ما سجلتش أي دخل لحد الآن.</p>`}
      </section>
    </main>
  `,document.querySelectorAll(`.delete-record`).forEach(e=>{e.addEventListener(`click`,()=>{confirm(`متأكد تبي تحذف المبلغ؟`)&&(delete n[e.dataset.date],localStorage.setItem(t,JSON.stringify(n)),l=`تم حذف المبلغ`,u())})}),document.querySelector(`#entryDate`).addEventListener(`change`,e=>{c=e.target.value||s,l=``,u()}),document.querySelector(`#incomeForm`).addEventListener(`submit`,e=>{e.preventDefault();let a=document.querySelector(`#amount`),o=Number(a.value);if(a.value.trim()===``||!Number.isFinite(o)||o<0){a.focus();return}n[c]=o,localStorage.setItem(t,JSON.stringify(n)),l=`تم حفظ المبلغ`;let s=c;n[s]=o,localStorage.setItem(t,JSON.stringify(n));let d=i(s);d.setDate(d.getDate()+1),c=r(d),l=`تم الحفظ، والتاريخ التالي جاهز`,u()})}u();