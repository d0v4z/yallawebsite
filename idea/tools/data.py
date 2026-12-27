"""Writes js/data.js, the starting catalog. The live copy is edited in /admin."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
L=lambda e,a:{'en':e,'ar':a}; M=[]
def m(id,cat,en,ar,den,dar,sizes,colors='',best=True): M.append(dict(id=id,cat=cat,name=L(en,ar),desc=L(den,dar),price=None,opts=None,img=f'img/{id}.webp',badge='',best=best,hidden=False,soldout=False,sizes=sizes,colors=colors))
T='S, M, L, XL, XXL'; W='28, 30, 32, 34, 36, 38'
m('denim','pants','Red-stitch grey jeans','جينز رمادي بتطريز أحمر','Washed grey denim with red embroidery on the back pocket.','جينز رمادي مغسول مع تطريز أحمر عالجيبة الورّانية.',W)
m('stripe','pants','Side-stripe sweatpants','بنطلون رياضة بخط جانبي','A wide white stripe down the leg and a small embroidered logo.','خط أبيض عريض عالجنب ولوغو صغير مطرّز.',T,'Black / أسود, Navy / كحلي')
m('jacket','jackets','Black leather-look jacket','جاكيت أسود ستايل جلد','Short cut, zip front, clean collar.','قصّة قصيرة، سحّاب من قدّام وقبّة مرتّبة.',T)
m('hoodie','tops','Navy Essence hoodie','هودي Essence كحلي','Thick navy hoodie with a small logo on the chest.','هودي كحلي سميك مع لوغو صغير عالصدر.',T)
m('legacy','tops','Blue Stwd Legacy sweatshirt','سويت شيرت Stwd Legacy أزرق','Royal blue, with the big white print on the front.','أزرق ملكي مع طبعة بيضا كبيرة من قدّام.',T)
m('light','pants','Light-wash baggy jeans','جينز فاتح واسع','Loose from the hip down, in a pale blue wash.','واسع من الخصر لتحت، بغسلة زرقا فاتحة.',W)
m('set','tops','Essence sweatshirt and pants','طقم Essence سويت شيرت وبنطلون','Top and bottom in the same faded purple grey.','فوق وتحت بنفس اللون الرمادي عبنفسجي.',T,best=False)
m('brown','tops','Brown hoodie','هودي بنّي','Dark brown, roomy, high neck.','بنّي غامق، مرتاح وقبّته عالية.',T,best=False)
C=[('tops','Hoodies and sweatshirts','هوديز وسويت شيرت'),('jackets','Jackets','جاكيتات'),('pants','Jeans and pants','جينز وبناطلين')]
D=dict(cats=[dict(id=a,en=b,ar=c) for a,b,c in C],menu=M,offers=[],info=dict(wa='96181758748',phone='81 758 748',insta='idea.wearhouse',announce=dict(on=False,en='',ar=''),closed=dict(on=False,en='',ar=''),delivery=L('','')))
open('js/data.js','w').write('/* IDEA Wearhouse: starting catalog, prices in US dollars (null = ask on WhatsApp). The live copy is edited in /admin. */\nwindow.IDEA='+json.dumps(D,ensure_ascii=False,indent=0)+';\n'); print(len(M))
