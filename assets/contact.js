/* Contact block: "Text us" (leave your number) + "Book a call" (goes to the booking flow). Used on home and the contact page. */
window.renderContact = function (el, base) {
  if (!el) return;
  const I = window.YICO, P = window.YP;
  const CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
  const CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3"/></svg>';
  el.innerHTML = `
  <div class="ctc rv" id="ctText">
    <div class="ci">${CHAT}</div>
    <h3>${L('Text us.', 'راسلنا.')}<br><span class="mu">${L('We’ll message you.', 'ومنحكيك نحنا.')}</span></h3>
    <p>${L('Leave your WhatsApp number and we’ll send you a message, usually the same day.', 'اترك رقم الواتساب ومنبعتلك رسالة، عادةً بنفس اليوم.')}</p>
    <form novalidate>
      <input class="fld" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required placeholder="${L('Your number, e.g. 71 123 456', 'رقمك، مثلاً 71 123 456')}" aria-label="${L('Your WhatsApp number', 'رقم الواتساب')}">
      <button class="btn or" type="submit"><span>${L('Text me', 'راسلوني')}</span>${I.ARW}</button>
    </form>
    <span class="small">${L('Opens WhatsApp with your number ready. Just tap send.', 'بيفتح واتساب ورقمك مكتوب. بس اكبس إرسال.')}</span>
    <span class="ok">${'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'}${L('Got it. We’ll text you soon.', 'وصلت. منبعتلك قريباً.')}</span>
  </div>
  <div class="ctc rv" style="--dl:.08s">
    <div class="ci">${CAL}</div>
    <h3>${L('Book a call.', 'احجز مكالمة.')}<br><span class="mu">${L('Plan it together.', 'ومنخطّط سوا.')}</span></h3>
    <p>${L('Tell us what you need in about a minute. We come back with an idea, a price and a time to talk.', 'قلّنا شو بتحتاج بدقيقة تقريباً. منرجعلك بفكرة، سعر ووقت للحكي.')}</p>
    <ul class="steps3"><li>${L('What you need', 'شو بتحتاج')}</li><li>${L('Your goal', 'هدفك')}</li><li>${L('Timing & budget', 'الوقت والميزانية')}</li><li>${L('Your details', 'معلوماتك')}</li></ul>
    <div class="bk"><a class="btn or mag" href="${P.booking}" data-go="contact"><span>${L('Book a call', 'احجز مكالمة')}</span>${I.ARW}</a></div>
  </div>`;
  const card = el.querySelector('#ctText'), f = card.querySelector('form'), inp = f.querySelector('input');
  f.onsubmit = e => {
    e.preventDefault();
    const n = inp.value.replace(/[^\d+]/g, '');
    if (n.replace(/\D/g, '').length < 7) { inp.focus(); inp.style.boxShadow = 'inset 0 0 0 1.5px #ff4d4d'; setTimeout(() => inp.style.boxShadow = '', 1400); return; }
    YUI.sendLead('text_me', { phone: n });
    const msg = L('Hi Yalla Website! Please message me on WhatsApp about a website.\nMy number: ', 'مرحبا يالا وبسايت! بليز راسلوني على واتساب بخصوص موقع.\nرقمي: ') + n;
    window.open(YUI.waLink(msg), '_blank', 'noopener');
    card.classList.add('sent');
  };
};
