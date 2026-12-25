import json,glob,gzip,os,re
cat={}
order="bed sofa armchair pouf chair desk coffee bedside sideboard bookcase wardrobe ruground rugrect floorlamp tablelamp lantern stringlights candle monstera plant flowers mirror printsun printpet shelf books mug records petbed bowls cattree ball teddy bunny".split()
O='../assets/'; tot=0
for k in order:
    m=json.load(open(f'out/{k}.json')); cat[k]=m
for k in order:
    b=gzip.compress(open(f'out/{k}.bin','rb').read(),9,mtime=0); tot+=len(b); open(O+f'items/{k}.bin','wb').write(b)
json.dump(cat,open(O+'items.json','w'),separators=(',',':')); print(len(cat),'items',tot//1024,'KB')
