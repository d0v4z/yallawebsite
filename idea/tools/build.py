"""Builds the IDEA Wearhouse pages. python3 tools/build.py. Change BASE and URL when the site moves to its own address."""
import json,os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=1; BASE='/idea/'; URL='https://yalawebsite.com/idea/'
q=lambda s:html.escape(s,quote=True)
T=lambda en,ar:f'data-en="{q(en)}" data-ar="{q(ar)}">{en}'
LG=lambda k:f'<img src="{BASE}img/logo-{k}.webp" width="900" height="469" alt="IDEA Wearhouse">'
B=lambda en,ar,h,c='',x='':f'<a class="btn {c}" href="{h}"{x}><span {T(en,ar)}</span></a>'
P=lambda n:BASE+n
NAV=[('shop.html','Shop','التشكيلة'),('index.html#size','Your size','قياسك'),('visit.html','Visit','زورنا')]
MAP='https://www.google.com/maps/search/?api=1&query=IDEA+Wearhouse+Tarek+Jdideh+Makassed+Hospital+Beirut'
def page(name,title,desc,main,cls='',index=True,ld='',pre='',dark=False):
    nav=''.join(f'<a href="{P(h)}"{" aria-current=page" if h==name else ""} {T(e,a)}</a>' for h,e,a in NAV)
    u=URL+('' if name=='index.html' else name)
    open(name,'w').write(f'''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
{'' if index else '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#111111">
<link rel="canonical" href="{u}">
<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{BASE}img/icon.png" type="image/png"><link rel="apple-touch-icon" href="{BASE}img/icon.png">
<link rel="preload" href="{BASE}fonts/jost.woff2" as="font" type="font/woff2" crossorigin>{pre}
<link rel="stylesheet" href="{BASE}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('id-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}}}catch(e){{}}}})(document.documentElement)</script>
<script>window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};</script><script defer src="/_vercel/insights/script.js"></script>
{ld}
</head>
<body class="{cls}">
<a class="skip" href="#main" {T("Skip to content","روح عالمحتوى")}</a>
<header class="hd{' on' if dark else ''}" id="hd"><a class="logo" href="{P('index.html')}">{LG('w')}</a><nav>{nav}</nav><div class="rt"><button class="lang" id="lang" type="button" aria-label="Switch language">عربي</button><a class="bag" href="{P('bag.html')}"><span {T("Bag","السلة")}</span><b id="cn">0</b></a></div></header>
<div class="annc" data-lv-annc hidden></div><div class="shut" data-lv-closed hidden></div>
<main id="main">{main}</main>
<footer><div class="wrap"><a class="flogo" href="{P('index.html')}">{LG('w')}</a><nav><a href="{P('shop.html')}" {T("Shop","التشكيلة")}</a><a href="{P('visit.html')}" {T("Visit","زورنا")}</a><a data-ig href="https://www.instagram.com/idea.wearhouse/" target="_blank" rel="noopener">Instagram</a><a data-wa href="https://wa.me/96181758748" target="_blank" rel="noopener">WhatsApp</a></nav><a class="by" href="https://yalawebsite.com" target="_blank" rel="noopener" {T("Website by Yalla Website","الموقع من Yalla Website")}</a></div></footer>
<a class="wa" id="wa" data-wa target="_blank" rel="noopener" href="https://wa.me/96181758748" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="M4 20l1.300-4A8 8 0 1 1 8.300 18.800zM9 8.500c0 3.500 3 6.500 6.500 6.500l.7-1.800-2.200-1-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1-2.200z"/></svg></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="{BASE}js/data.js?v={V}"></script>
<script src="{BASE}js/live.js?v={V}" data-site="idea"></script>
<script src="{BASE}js/app.js?v={V}" data-base="{BASE}"></script>
</body></html>''')
LD='<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@type":"MensClothingStore","name":"IDEA Wearhouse","address":{"@type":"PostalAddress","streetAddress":"Near Makassed Hospital, Tarek Jdideh","addressLocality":"Beirut","addressCountry":"LB"},"telephone":"+96181758748","url":URL,"image":URL+"img/og.jpg","sameAs":["https://www.instagram.com/idea.wearhouse/"]})+'</script>'
page('index.html','IDEA Wearhouse | Menswear in Tarek Jdideh, Beirut','Hoodies, denim, jackets and sweatpants for men, near Makassed Hospital in Tarek Jdideh, Beirut. Ask for your size on WhatsApp.',f'''
<section class="hero"><div class="hph"><picture><source media="(min-width:900px)" srcset="{BASE}img/shop-d.webp"><img src="{BASE}img/shop.webp" width="1080" height="1894" fetchpriority="high" alt="Inside IDEA Wearhouse at night: the lit IDEA sign, the cash desk and the curtain"></picture></div>
<div class="htx"><h1 {T("Your next outfit is near Makassed","تيابك الجداد حدّ المقاصد")}</h1><p {T("Hoodies, denim, jackets and sweatpants for men, in Tarek Jdideh, Beirut.","هوديز، جينز، جاكيتات وبناطلين رجّالي، بطريق الجديدة، بيروت.")}</p><div class="ctas">{B("See the clothes","شوف التشكيلة",P('shop.html'),'lt')}<a class="tl" data-wa target="_blank" rel="noopener" href="https://wa.me/96181758748" {T("Ask on WhatsApp","اسأل عالواتساب")}</a></div></div></section>
<section class="sec" data-lv-offers hidden><div class="wrap"><h2 {T("Offers","عروض")}</h2><div class="ofl" data-lv-list></div></div></section>
<section class="sec" id="now"><div class="wrap"><div class="top"><h2 {T("On the rail now","موجود هلّق")}</h2><a class="tl" href="{P('shop.html')}" {T("All of it","كل التشكيلة")}</a></div><div class="rail" id="picks"></div></div></section>
<section class="fit" id="size"><div class="cur" aria-hidden="true"></div><div class="ftx"><h2 {T("Tell us your height and weight, we’ll tell you your size","قلنا طولك ووزنك، منقلك قياسك")}</h2>
<div class="rg"><label for="fh" {T("Height","الطول")}</label><output id="oh"></output><input type="range" id="fh" min="150" max="205" value="176"></div>
<div class="rg"><label for="fw" {T("Weight","الوزن")}</label><output id="ow"></output><input type="range" id="fw" min="45" max="140" value="76"></div>
<a class="btn lt" id="fgo" target="_blank" rel="noopener" href="https://wa.me/96181758748"><span {T("Ask for my size on WhatsApp","اسأل عن قياسي عالواتساب")}</span></a></div></section>
<section class="vis"><div class="vph rv"><img src="{BASE}img/bags.webp" width="1200" height="1003" loading="lazy" alt="Friends outside the shop carrying shopping bags"></div><div class="vtx"><h2 {T("Come try it on","تعا جرّب")}</h2><p {T("We’re in Tarek Jdideh, Beirut, near Makassed Hospital.","نحنا بطريق الجديدة، بيروت، حدّ مستشفى المقاصد.")}</p><div class="ctas">{B("Open the map","افتح الخريطة",MAP,'',' target="_blank" rel="noopener"')}<a class="tl" data-tel href="tel:+96181758748" dir="ltr">81 758 748</a></div></div></section>
''','p-home',ld=LD,dark=False,pre=f'<link rel="preload" as="image" href="{BASE}img/shop.webp" media="(max-width:899px)"><link rel="preload" as="image" href="{BASE}img/shop-d.webp" media="(min-width:900px)">')
page('shop.html','Shop | IDEA Wearhouse, Beirut','What’s in at IDEA Wearhouse: hoodies, sweatshirts, jackets, jeans and sweatpants for men. Pick a piece and ask for your size.',f'''
<div class="wrap pt"><h1 {T("Shop","التشكيلة")}</h1><div class="fil" id="fil" role="group" aria-label="Filter"></div><div class="rail all" id="list"></div></div>''',dark=True)
page('item.html','IDEA Wearhouse','A piece from IDEA Wearhouse, Tarek Jdideh, Beirut.','<div class="itm" id="itm"></div><div class="wrap sec more"><h2 '+T("Wear it with","بيلبق معها")+'</h2><div class="rail tri" id="more"></div></div>',dark=True,index=False)
page('bag.html','Your bag | IDEA Wearhouse','Send your bag to IDEA Wearhouse on WhatsApp.',f'''
<div class="wrap pt bagp"><h1 {T("Your bag","السلة")}</h1><div id="empty" hidden><p {T("Nothing in it yet.","بعد ما في شي.")}</p>{B("See the clothes","شوف التشكيلة",P('shop.html'))}</div>
<form id="bform" novalidate><div id="lines"></div><div class="fm"><fieldset><legend {T("How do you want it?","كيف بدّك ياها؟")}</legend><label><input type="radio" name="t" value="shop" checked><span {T("I’ll pass by the shop","بمرق عالمحل")}</span></label><label><input type="radio" name="t" value="del"><span {T("Ask about delivery","اسأل عن التوصيل")}</span></label></fieldset>
<label class="fd"><span {T("Your name","اسمك")}</span><input name="n" autocomplete="name"></label><label class="fd" id="af" hidden><span {T("Your area","منطقتك")}</span><input name="a" autocomplete="address-level2"></label><label class="fd"><span {T("Anything else? (optional)","شي تاني؟ (إذا بدّك)")}</span><textarea name="o" rows="2"></textarea></label><p class="err" id="err" role="alert"></p>
<p class="tot" id="tot" hidden></p><button class="btn" type="submit"><span {T("Send on WhatsApp","ابعت عالواتساب")}</span></button><p class="sm" {T("WhatsApp opens with your list written. We reply with what’s available and the price.","الواتساب بيفتح واللايحة مكتوبة. منردّ عليك بالموجود والسعر.")}</p></div></form></div>''',dark=True,index=False)
page('visit.html','Visit | IDEA Wearhouse, Tarek Jdideh','Find IDEA Wearhouse in Tarek Jdideh, Beirut, near Makassed Hospital. Call or WhatsApp 81 758 748.',f'''
<div class="vz"><div class="vzp"><img src="{BASE}img/shop-d.webp" width="2000" height="2167" alt="The cash desk and lit IDEA sign inside the shop"></div><div class="vzt"><h1 {T("Near Makassed Hospital, Tarek Jdideh","حدّ مستشفى المقاصد، طريق الجديدة")}</h1><ul>
<li><a href="{MAP}" target="_blank" rel="noopener"><span {T("Map","الخريطة")}</span><b {T("Beirut, Tarek Jdideh","بيروت، طريق الجديدة")}</b></a></li>
<li><a data-wa target="_blank" rel="noopener" href="https://wa.me/96181758748"><span>WhatsApp</span><b dir="ltr" data-ph>81 758 748</b></a></li>
<li><a data-tel href="tel:+96181758748"><span {T("Call","اتّصل")}</span><b dir="ltr" data-ph>81 758 748</b></a></li>
<li><a data-ig target="_blank" rel="noopener" href="https://www.instagram.com/idea.wearhouse/"><span>Instagram</span><b dir="ltr" data-igt>@idea.wearhouse</b></a></li></ul><p class="dl" data-lv-delivery hidden></p></div></div>''',dark=True)
print('built')
