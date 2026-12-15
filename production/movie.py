"""Render a narrated chemistry lesson. Units correspond to 120 pixels at 1080p."""
from pathlib import Path
import os, sys, json, time, subprocess
from functools import lru_cache
from math import sin,cos,pi
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageOps
import imageio_ffmpeg
from lesson import title,topic
import optics as gl
from optics import rot
os.chdir(Path(__file__).resolve().parent)
sc=json.loads(Path('cache/scenes.json').read_text())
W,H=1920,1080
gl.init(W,H)
fps=24
ink='#003768'
teal='#006960'
wine='#B30838'
red='eb363d'
white='d7e8f9'
blue='1976cb'
green='17ac78'
gold='ffa61a'
slate='344a68'
aqua='0896a5'
purple='795bbc'
rod='879eb6'
@lru_cache(None)
def color(c):return tuple(v/255 for v in bytes.fromhex(c))
@lru_cache(None)
def font(size,b):return ImageFont.truetype('C:/Windows/Fonts/'+('segoeuib' if b else 'segoeui')+'.ttf',size)
def text(x,y,s,size=44,col=ink,a='mm',b=True):
    pen.text((x,y),s,font=font(size,b),fill=col,anchor=a)
def tag(x,y,s,size=40,col=ink):
    w=pen.textlength(s,font=font(size,True))/2+25
    pen.rounded_rectangle((x-w,y-size*.8-6,x+w,y+size*.8+6),23,fill='white',outline='#b1cadb',width=3)
    text(x,y-3,s,size,col)
def point(x,y):return (960+120*x,540-120*y)
def ball(p,r,c):
    items.append((*p,r,*color(c),0))
def link(p,q,r=.1,c=rod):
    n=max(2,int(sum((x-y)**2 for x,y in zip(p,q))**.5/(r*.38)))
    for j in range(n+1):
        t=j/n
        items.append((p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t,p[2]*(1-t)+q[2]*t,r,*color(c),0))
def ease(t):
    u=min(1,max(0,t))
    return u*u*(3-2*u)
def step(j,span=2.0,delay=0):
    return ease((now-ch['lines'][j][0]-delay)/span)
def water(p,s=1,z=0,y=0):
    a=np.array(p)
    ball(a,.55*s,red)
    for sign in [-1,1]:
        h=a+rot(y,0,z)@np.array([.79*sign,-.612,0])*1.1*s
        ball(h,.36*s,white)
        link(a,h,.128*s)
def lattice(p,s,angle,stretch=1):
    for i,j,k in np.ndindex(4,4,4):
        a=np.array([i-1.5,j-1.5,k-1.5])
        b=(i+j+k)%2
        ball(p+rot(angle,.31,.13)@a*s*stretch,(.58 if b else .4)*s,green if b else blue)
def credit():
    im=Image.open('../app/assets/author-victor-garcia.png').convert('RGB')
    im=ImageOps.fit(im,(161,161))
    mask=Image.new('L',im.size)
    ImageDraw.Draw(mask).ellipse((0,0,160,160),fill=255)
    pen.ellipse((870,150,1050,330),fill='#C7EAFB')
    overlay.paste(im,(880,160),mask)
    text(960,412,'Created by',42,teal)
    text(960,507,'Dr. Victor Garcia Martinez, MSN-FNP, RN',64)
    text(960,602,'Associate Professor',47)
    text(960,678,'Lone Star College-North Harris',47)
    text(960,826,'US English narration   /   Kokoro af_heart',35,teal)
    if topic==2:text(960,885,'Human deoxyhemoglobin   /   RCSB PDB 4HHB',33,teal)
last=None
def frame(t,clean=False):
    global items,pen,overlay,now,ch,last
    gl.begin()
    items=[]
    now=t
    n=next((i for i,c in enumerate(sc) if c['end']>t),len(sc))
    if n==len(sc):
        if last!='credits':
            overlay=Image.new('RGBA',(W,H))
            pen=ImageDraw.Draw(overlay)
            credit()
            gl.overlay.write(overlay.tobytes())
            last='credits'
        return gl.end()
    ch=sc[n]
    u=t-ch['start']
    line=max(0,sum(t>=l[0] for l in ch['lines'])-1)
    overlay=Image.new('RGBA',(W,H))
    pen=ImageDraw.Draw(overlay)
    label=scene(n,u,line)
    gl.show(items)
    if not clean:
        pen.rectangle((86,66,99,181),fill=wine)
        text(132,83,f'BIOL 2401    /    CHEMISTRY                                    {n+1:02}   OF   {len(sc):02}',30,teal,'lm')
        name=ch['title']
        text(128,147,name,70 if len(name)<32 else 60,ink,'lm')
        text(1828,82,'CH 02',34,ink,'rm')
        if label:text(960,898,label,46 if len(label)<55 else 40)
        pen.rounded_rectangle((85,980,1835,989),4,fill='#c0d5e4')
        pen.rounded_rectangle((85,980,89+1746*t/sc[-1]['end'],989),4,fill=teal)
    else:overlay=Image.new('RGBA',(W,H))
    gl.overlay.write(overlay.tobytes())
    return gl.end(aperture=.16,fade=1 if clean else .15+.85*ease(min(u,ch['end']-t)/.37))
def save(t,path,clean=False):
    Image.frombytes('RGBA',(W,H),frame(t,clean)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB').resize((1280,720),Image.Resampling.LANCZOS).save(path,quality=94)
def main():
    start=time.time()
    if 'render' not in sys.argv:
        grid=Image.new('RGB',(1200,225*len(sc)))
        for i,c in enumerate(sc):
            for j,f in enumerate([.15,.52,.84]):
                t=c['start']+f*(c['end']-c['start'])
                path=f'cache/test{i}-{j}.jpg'
                save(t,path)
                grid.paste(Image.open(path).resize((400,225)),(j*400,i*225))
                if j==(2 if topic==1 and i in (2,3,4) else 1):save(c['end']-.55 if topic==1 and i in (2,3,4) else t,f'../app/media/s{i}.jpg')
        save(3,'../app/media/cover.jpg')
        save(3,'../app/media/preview.jpg',True)
        save(sc[-1]['end']+2,'cache/credit.jpg')
        grid.save('cache/grid.jpg',quality=91)
        return
    total=round((sc[-1]['end']+4)*fps)
    pipe=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','-','-vf','vflip,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','16','-threads','6','cache/clean.mp4'],stdin=subprocess.PIPE)
    for i in range(total):
        pipe.stdin.write(frame(i/fps))
        if i%240==0:print(i,total,round(time.time()-start,1),flush=True)
    pipe.stdin.close()
    assert pipe.wait()==0


colors=['b30838','cf3040','e44a29','f17d22','fdb425','d4be1b','80b440','189770','029498','0282b6','1060be','354bb1','5e43ac','8143a1','963884']
def scale(y,t):
    for i,c in enumerate(colors):
        ball(((i-7)*.89,(540-y)/120+.025*sin(2*t+i),0),.405,c)
        text(960+(i-7)*106.8,y+86,str(i),39)
def co2(p,s,y):
    ball(p,.51*s,slate)
    for sig in [-1,1]:
        a=p+rot(y,0,.25)@np.array([sig*s,0,0])
        ball(a,.46*s,red)
        for z in [-1,1]:
            off=np.array([0,z*.125*s,0])
            link(off+p,off+a,.07*s)
def scene(n,t,l):
    if n==0:
        scale(625,t)
        for x,y,c,r,name in [(426,408,red,.86,'Gastric fluid   2.0'),(1003,403,teal[1:],.86,'Blood   7.40')]:
            ball([(x-960)/120,(540-y)/120+.08*sin(1.3*t+x),0],r,c)
            tag(x,248,name,39)
            pen.polygon([(x,558),(x-14,530),(x+14,530)],fill=ink)
        water([4.03,1.24,0],1.04,-.3,t*.45)
        return 'Lower pH                                      Higher pH'
    if n==1:
        f=step(1,3,1)
        ball((-3.32,0,0),.89,green)
        water([2.61,0,0],1.35,1.57,.22*sin(t*.7))
        h=[-1.99+3.11*f,.49*sin(pi*f),.1]
        ball(h,.48,white)
        if f<.1:link([-3.32,0,0],h,.13)
        if f>.89:link(h,[2.61,0,0],.13)
        tag(566,299,'HCl   /   Acid' if f<.9 else 'Cl⁻   /   Chloride',42)
        tag(1270,299,'H₂O   /   Base' if f<.9 else 'H₃O⁺   /   Hydronium',42)
        return 'HCl  +  H₂O    →    Cl⁻  +  H₃O⁺'
    if n==2:
        scale(728,t)
        f=step(2,1.9,.5)+step(3,2.3,2)
        x=853-107*f
        pen.polygon([(x,664),(x-17,630),(x+17,630)],fill=ink)
        value=round(6-f,2)
        count=round(10**(6-value))
        for i in range(count):
            j,k=divmod(i,10)
            ball([2.94+k*.32,1.99-j*.32+.024*sin(i+t*2),0],.138,wine[1:])
        text(599,376,'pH '+str(value),94)
        text(598,510,('≈ ' if value%1 else '')+str(count)+'×   H⁺ activity',54,teal)
        return 'A drop of 1 pH unit means 10× the H⁺ activity'
    if n in [3,4]:
        rows=[('Gastric secretions',1.0,3.5),('Sweat',4.0,6.8),('Nasal mucus',5.5,6.5),('Saliva',6.2,7.6)] if n==3 else [('Urine',4.6,8.0),('Bile',6.4,8.6),('Semen*',7.2,8.0)]
        for j in range(10):
            x=593+j*98
            pen.line((x,305,x,784),fill='#b7cedc',width=3)
            text(x,257,str(j),36)
        for j,(name,a,b) in enumerate(rows):
            y=374+117*j
            active=l==j
            c=wine if active else ink
            text(135,y,name,43,c,'lm')
            x=593+98*a
            extent=(b-a)*98*(.1+.9*step(j,1.8)) if l<=j else (b-a)*98
            if j<=l:
                pen.rounded_rectangle((x,y-18,x+extent,y+18),15,fill=c)
                ball(((x+extent-960)/120,(540-y)/120,0),.218,gold)
                text(1560,y,f'{a:.1f}–{b:.1f}',47,c,'lm')
        return 'Values vary with conditions and collection' if n==3 else '*Traditional example. Higher values also occur.'
    if n in [5,8]:
        a,b=692,1228
        pen.rounded_rectangle((153,494,1767,560),24,fill='#90b0ca')
        pen.rectangle((a,494,b,560),fill=teal)
        for x,s in [(156,'7.25'),(a,'7.35'),(960,'7.40'),(b,'7.45'),(1764,'7.55')]:
            text(x,627,s,45)
        if n==5:
            p=7.4-.02*step(1,1.5)-.08*step(2,1.4)+.20*step(2,1.9,4.3)
            x=960+(p-7.4)*5360
            ball([(x-960)/120,1.34,0],.35,gold)
            tag(x,262,f'{p:.2f}',50)
            pen.polygon([(x,486),(x-17,433),(x+17,433)],fill=ink)
            for x,s in [(399,'Acidemia'),(960,'Usual interval'),(1500,'Alkalemia')]:text(x,766,s,43)
            return 'Arterial blood   /   pH 7.35–7.45'
        for d,s in [(-1,'Acidosis'),(1,'Alkalosis')]:
            x=960+d*(350+275*(.5-.5*cos(t*1.36)))
            pen.line((960,383,x,383),fill=wine,width=14)
            pen.polygon([(x+d*46,383),(x,345),(x,421)],fill=wine)
            text(960+450*d,271,s,55)
        text(960,749,'Measured pH reflects all active processes',47,teal)
        return 'Check CO₂ and bicarbonate alongside pH'
    if n==6:
        f=step(1,1.8,1)+step(1,1.8,4)-step(2,2,.5)-step(3,2,.3)
        active=round(f)
        for j,(x,s) in enumerate([(385,'CO₂ + H₂O'),(960,'H₂CO₃'),(1535,'H⁺ + HCO₃⁻')]):
            text(x,720,s,61,wine if active==j else ink)
        for x in [674,1246]:
            for d in [-1,1]:
                y=724-d*12
                pen.line((x-46,y,x+46,y),fill=teal,width=6)
                pen.polygon([(x+d*53,y),(x+d*26,y-11*d),(x+d*26,y)],fill=teal)
        co2(np.array([-5.43,.45,0]),.77,.35*sin(t))
        water([-3.51,.39,0],.74,-.14,.44*sin(t))
        for x in [0,4.79]:
            ball((x,.53,0),.43,slate)
            for j in range(3):
                a=pi/2+2*pi*j/3+.13*sin(t)
                r=np.array([cos(a),sin(a),0])
                o=[x,.53,0]+r
                ball(o,.38,red)
                link([x,.53,0],o)
                if j==1 or (x==0 and j==2):
                    h=o+.69*r
                    link(o,h,.09)
                    ball(h,.25,white)
        ball([6.36,1.44+.11*cos(t*2),0],.235,gold)
        text(1724,271,'H⁺',35)
        x=385+575*f
        pen.rounded_rectangle((x-156,788,x+156,801),6,fill=wine)
        return ['A buffer limits pH change','Carbonic acid can release H⁺','Bicarbonate accepts H⁺','CO₂ can leave through the lungs'][l]
    count=round(5+14*step(0,5)-16*step(2,4))
    for i in range(count):
        co2(np.array([-5.33+1.39*(i%5)+.11*sin(t+i),1.64-(i//5)*1.09+.13*cos(t+i),0]),.42,.54*cos(t+i))
    if l<3:
        text(1405,397,'CO₂ rises' if l<2 else 'CO₂ falls',80)
        tag(1400,591,'pH tends to fall' if l<2 else 'pH tends to rise',47,wine)
    else:
        text(1375,380,'Kidneys',71)
        text(1375,512,'Acid excretion',48,teal)
        text(1375,607,'Bicarbonate recovery',48,teal)
    return ['Less ventilation','More H⁺ in solution','More ventilation','Slower adjustment over hours to days'][l]
main()

