"""Rebuild the green turtle's relief map and tidy its skin. Run from biota/.
Usage: turtle_relief.py ORIGINAL_SKIN.webp   (the unprocessed skin, so reruns do not compound)
Relief channels: red = height above the centreline, green = depth below it (both x 0.2 body units), blue = carapace.
"""
import sys
import cv2
import numpy as np

# Outlines traced from the photograph.
shell=[(900,615),(1000,625),(1060,665),(1130,720),(1200,790),(1270,880),(1320,980),(1350,1080),(1358,1160),(1343,1260),(1308,1350),(1268,1440),(1198,1530),(1118,1600),(1040,1648),(960,1698),(880,1742),(830,1783),(805,1770),(780,1783),(740,1728),(680,1658),(620,1588),(560,1508),(500,1408),(452,1290),(427,1180),(422,1080),(437,980),(494,880),(570,790),(655,718),(738,672),(830,622)]
head=[(880,625),(922,530),(962,440),(1002,350),(1042,292),(1090,285),(1138,292),(1157,340),(1147,420),(1117,500),(1073,570),(1050,660),(960,660)]
fl=[(640,735),(652,688),(560,688),(450,703),(350,723),(270,757),(210,791),(174,792),(173,750),(203,692),(253,633),(342,573),(422,538),(500,518),(590,505),(658,523),(707,562),(727,612),(780,680)]
fr=[(1130,740),(1155,712),(1168,660),(1202,613),(1260,588),(1330,583),(1430,593),(1530,618),(1610,663),(1668,712),(1707,770),(1721,820),(1713,846),(1660,841),(1580,811),(1480,781),(1380,766),(1300,768),(1248,763),(1250,850),(1180,850)]
hl=[(620,1540),(543,1582),(493,1617),(444,1670),(436,1720),(462,1752),(510,1776),(568,1761),(627,1722),(690,1680),(680,1600)]
hr=[(920,1700),(925,1737),(934,1780),(962,1827),(1010,1861),(1058,1846),(1076,1790),(1071,1720),(1060,1630),(980,1640)]

a=np.array([155,-1160.]);a/=np.hypot(*a);b=np.array([-a[1],a[0]])
c=np.array([880,1100.])
outlines=[(np.array(p,float)-c)@np.stack([a,b],1) for p in (shell,head,fl,fr,hl,hr)]
every=np.concatenate(outlines);lo=every.min(0);W=1024;s=(W-32)/np.ptp(every[:,0]);H=int(np.ptp(every[:,1])*s)+32
masks=[]
for o in outlines:
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round((o-lo)*s+16).astype(np.int32)],255)
    masks.append(cv2.GaussianBlur(m,(0,0),3)>127)
q=4;w,h=W//q,H//q
def vault(mask,shrink=17):
    """Poisson height: a parabola across the outline, 1 at the deepest point."""
    k=cv2.erode(mask.astype(np.uint8)*255,np.ones((shrink,shrink)));k=(cv2.resize(k,(w,h),interpolation=cv2.INTER_AREA)>127).astype(np.float32)
    z=np.zeros_like(k)
    for _ in range(4000):z=(cv2.blur(z,(3,3),borderType=cv2.BORDER_CONSTANT)+.05)*k
    return z/z.max()
step=lambda x,l,r:(lambda t:t*t*(3-2*t))(np.clip((x-l)/(r-l),0,1))
X,Y=np.meshgrid((np.arange(w)+.5)*q,(np.arange(h)+.5)*q);mid=497
u=vault(masks[0])
# Low vault, tallest over the shoulders, with a thin flared margin and a faint keel.
top=.150*u**.95*(.5+.5*step(u,0,.3))*(1+.16*np.clip((X-430)/350,-1,1))+.007*np.exp(-((Y-mid)/26)**2)*step(u,.05,.4)
top+=.004*step(u,0,.05)
# The shell is a bowl turned over the body: a lip under the margin, then soft skin, then a small flat plastron.
under=.003*step(u,0,.05)+.064*step(u,.13,.5)
limbTop=np.zeros_like(u);limbUnder=np.zeros_like(u)
skull=step(X,850,930)
for i,m in enumerate(masks[1:],1):
    r=np.sqrt(vault(m,19))
    if i==1: t,d=r*(.046+.012*skull),r*(.046+.008*skull)
    else:
        out=step(np.abs(Y-mid),190,400) if i<4 else step(210-X,0,170)
        t=r*(.030-.019*out);d=r*(.030-.021*out)
    limbTop=np.maximum(limbTop,t);limbUnder=np.maximum(limbUnder,d)
cover=cv2.resize(masks[0].astype(np.float32),(w,h),interpolation=cv2.INTER_AREA);cover=cv2.GaussianBlur(cover,(0,0),.8)
def mix(carapace,limb):
    z=(carapace*cover+limb*(1-cover)).astype(np.float32)
    return np.minimum(cv2.GaussianBlur(z,(0,0),.9),z*3)  # exactly zero at the outline, so both sheets meet
out=np.dstack([cover,mix(under,limbUnder)/.2,mix(top,limbTop)/.2])
cv2.imwrite('skins/greenTurtle-height.png',np.round(np.clip(out,0,1)*255).astype(np.uint8))

skin=cv2.imread(sys.argv[1]).astype(np.float32)/255
assert skin.shape[:2]==(H*3,W),(skin.shape,H,W)
inside=cv2.GaussianBlur(masks[0].astype(np.float32),(0,0),3)[...,None]
upper=skin[:H].copy();lower=skin[H:2*H].copy()
# Seams between scutes: sharpening had turned them white. Settle them towards the plate beside them.
plate=cv2.medianBlur((upper*255).astype(np.uint8),31).astype(np.float32)/255
seam=np.clip((upper.mean(2)-plate.mean(2)-.05)/.2,0,1)[...,None]*inside
upper=upper*(1-.68*seam)+(plate*np.float32([.92,1.10,1.18])+.02)*.68*seam
# Belly. The photograph shows only the back, so the plastron is painted from its known plates:
# six pairs either side of a midline seam, joined to the shell by a bridge between the flippers.
rng=np.random.default_rng(4)
def grain(size):
    n=cv2.GaussianBlur(rng.standard_normal((H,W)).astype(np.float32),(0,0),size);return n/n.std()
U=cv2.resize(u.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
wob=grain(14)*3;px=xx+wob;off=np.abs(yy-mid)+grain(17)*2
bgr=lambda r,g,b:np.float32([b,g,r])/255
belly=np.ones((H,W,3),np.float32)*bgr(226,207,158)
belly*=(1+.035*grain(40)+.025*grain(7)+.015*grain(1.5))[...,None]
belly=belly*(1-.16*np.clip(grain(22)-.6,0,1)[...,None]*np.float32([1.3,1,.7]))
seams=np.abs(off)*1.0
for x0,bow in ((175,22),(270,-10),(385,8),(500,-8),(605,14),(690,-26)):
    line=np.abs(px-(x0+bow*np.minimum(off/170,1)**2));line=np.where(off<205,line,99);seams=np.minimum(seams,line)
edge=np.abs(off-(128+62*step(xx,140,360)*(1-step(xx,560,760))));seams=np.minimum(seams,np.where((xx>140)&(xx<740),edge,99))
belly*=1-(.34*np.exp(-(seams/2.6)**2)+.07*np.exp(-(seams/13)**2))[...,None]*np.float32([1.15,1,.85])
skinTone=bgr(188,172,140)*(1+.07*grain(5)+.05*grain(2))[...,None]
plastron=step(U,.30,.46)[...,None];belly=skinTone*(1-plastron)+belly*plastron
# Undersides of the limbs keep the photographed scales, faintly, on pale skin.
lum=cv2.GaussianBlur(upper,(0,0),1).mean(2);lum=(lum/np.maximum(cv2.GaussianBlur(lum,(0,0),14),.05)-1).clip(-.6,.6)
limb=bgr(206,186,142)*(1+.16*lum+.04*grain(9))[...,None]
lower=belly*inside+limb*(1-inside)
# Around every outline the belly takes the colour of the back, so there is no line where they meet.
whole=np.any(masks,0).astype(np.uint8);far=cv2.distanceTransform(whole,cv2.DIST_L2,5)
rim=cv2.distanceTransform(masks[0].astype(np.uint8),cv2.DIST_L2,5)
near=1-step(far,3,26);lip=(1-step(rim,8,62))*masks[0]
turn=np.maximum(near,lip*.7)[...,None];soft=cv2.GaussianBlur(upper,(0,0),2)
lower=lower*(1-turn)+soft*turn
skin[:H]=upper;skin[H:2*H]=lower
cv2.imwrite('skins/greenTurtle.webp',np.round(np.clip(skin,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
print(W,H,top.max(),under.max())
