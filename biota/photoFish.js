import * as THREE from "./three.js";
import { sunStandIns } from "./oceanPass.js?v=7";

// Animals skinned with licensed field photographs (see skins/CREDITS.md).
// Each skin stacks the levelled side view over its silhouette. Stations are
// [x, dorsal, ventral] in skin pixels, nose to the right, and trace the solid
// body only: whatever the silhouette holds beyond them is fin membrane.
// girth: half-thickness in pixels. eye: x, y, pupil radius. pec: x, y, length.
// wings: a shark's stiff pectorals, spread this far from the flank.
// rows: scales between back and belly, about 24 unless set. sheen: how much they glint.
// gill: rearmost point of the gill cover. mouth: corner to lip.
// fan: outline of a paired fin in the photograph, cut out and hinged at root. pairs: where it is used, as
// [x, y, how far out on the flank, size, angle, spread from the body, widening]. mend: torn fin edge to fill.
// trim: background to drop, as [from x, to x, above or below].
const fish = {
  achillesTang: { rows: 42, girth: 74, eye: [888, 238, 14], pec: [795, 375, 120], fin: 0x2b2638, tail: [4.6, 0.055],
    body: [[200,285,345],[265,272,348],[330,205,385],[400,150,425],[500,100,458],[600,78,470],[700,85,474],[800,118,462],[880,165,428],[930,215,408],[965,280,395],[990,345,388],[1004,372,380]] },
  anthias: { rows: 17, girth: 72, eye: [978, 270, 10], pec: [820, 370, 140], fin: 0xffb05a, tail: [6.4, 0.07],
    body: [[255,205,343],[300,223,342],[350,234,352],[400,240,374],[450,232,394],[500,222,408],[550,212,418],[600,200,425],[700,180,427],[780,162,415],[850,151,386],[900,161,368],[950,186,334],[985,213,298],[1012,246,268]] },
  blacksmith: { rows: 13, girth: 78, eye: [925, 197, 13], pec: [765, 285, 155], fin: 0x9fb6b8, tail: [6, 0.06],
    body: [[150,156,254],[200,156,262],[250,138,282],[300,114,310],[350,95,335],[400,78,355],[450,62,370],[500,48,379],[600,32,385],[700,36,378],[800,48,355],[850,62,338],[900,92,315],[950,126,280],[980,150,250],[1010,180,206]] },
  blueRock: { rows: 26, girth: 78, eye: [942, 258, 15], pec: [795, 280, 150], fin: 0x7f8b9c, tail: [4, 0.05],
    body: [[195,160,262],[250,165,257],[300,150,272],[350,110,300],[400,80,322],[450,62,334],[520,58,338],[600,52,342],[680,54,350],[750,72,360],[810,96,362],[860,125,360],[900,155,355],[950,200,338],[985,245,320],[1012,285,302]] },
  blueTang: { rows: 42, girth: 74, eye: [890, 212, 12], pec: [775, 395, 160], fin: 0x5b86d8, tail: [4.8, 0.05],
    body: [[262,274,372],[310,268,374],[350,205,398],[400,150,430],[450,113,456],[500,90,476],[600,64,497],[700,50,497],[770,48,484],[820,56,468],[870,82,444],[910,116,417],[950,176,389],[980,242,371],[1000,298,360],[1014,325,346]] },
  chromis: { rows: 13, girth: 82, eye: [950, 274, 12], pec: [770, 330, 150], fin: 0x8d7a72, tail: [6.4, 0.06],
    body: [[215,160,275],[270,150,285],[340,110,330],[420,75,378],[520,48,420],[620,30,445],[700,28,450],[780,45,445],[850,85,425],[910,140,392],[960,205,355],[995,262,335],[1005,300,318]] },
  clownfish: { rows: 22, girth: 72, eye: [930, 245, 13], pec: [770, 300, 140], fin: 0xf08a2a, tail: [6.4, 0.07],
    body: [[215,200,345],[260,220,338],[300,220,342],[350,190,352],[400,150,365],[450,125,375],[500,112,385],[600,102,390],[700,100,392],[760,102,405],[800,110,405],[850,130,392],[900,155,368],[950,185,345],[985,215,318],[1010,245,290]] },
  convictTang: { rows: 42, girth: 74, eye: [913, 188, 11], pec: [795, 330, 140], fin: 0xdfe3c4, tail: [5.2, 0.055],
    body: [[200,232,305],[250,228,308],[310,190,345],[400,120,385],[500,85,425],[600,65,440],[700,55,440],[800,62,410],[870,95,365],[920,150,335],[960,215,315],[990,255,305],[1006,272,290]] },
  copperRock: { rows: 25, girth: 78, eye: [868, 268, 22], pec: [680, 280, 160], fin: 0x9a7a68, tail: [3.8, 0.05],
    gill: [636, 262], mouth: [905, 358, 1002, 300], pairs: [[694, 302, .94, 1, -2.9, .62, 1], [648, 346, .5, .62, -2.48, .3, 1]],
    fan: { root: [690, 332], cut: [[664, 322], [706, 372], [682, 440], [610, 516], [534, 546], [478, 526], [474, 470], [500, 405], [560, 347]] },
    mend: [[24, 240], [13, 300], [22, 362], [52, 404], [84, 424], [130, 330]],
    body: [[225,240,320],[280,225,310],[340,190,312],[400,145,320],[450,130,325],[520,118,340],[620,108,355],[700,110,372],[760,125,378],[830,150,380],[880,175,378],[920,190,368],[960,230,355],[990,255,345],[1012,285,325]] },
  creole: { rows: 26, girth: 70, eye: [970, 142, 11], pec: [830, 200, 130], fin: 0xd98a7a, tail: [5.2, 0.065],
    body: [[240,130,222],[300,130,218],[350,112,238],[400,92,254],[450,75,264],[500,58,271],[600,34,274],[700,21,274],[800,21,264],[850,33,252],[900,63,234],[950,100,206],[990,134,175],[1012,150,160]] },
  durgon: { rows: 18, girth: 84, eye: [800, 92, 9], pec: [770, 195, 90], fin: 0x232a3c, tail: [2.9, 0.035], undulate: 0.022,
    body: [[200,168,245],[260,165,240],[320,140,248],[400,100,275],[480,72,305],[560,50,312],[660,30,318],[760,25,310],[850,48,290],[920,80,255],[970,115,222],[1000,145,195],[1008,162,178]] },
  fourspot: { rows: 17, girth: 62, eye: [858, 290, 13], pec: [745, 350, 150], fin: 0xffd84a, tail: [5, 0.04],
    body: [[165,305,368],[200,285,375],[240,215,400],[320,120,440],[420,65,470],[520,40,482],[620,38,470],[700,55,455],[780,110,440],[850,170,410],[900,220,380],[950,262,352],[985,285,330],[1005,300,318]] },
  frenchAngelfish: { rows: 15, girth: 80, eye: [940, 380, 20], pec: [850, 565, 150], fin: 0x2a3148, tail: [5, 0.05],
    body: [[250,440,585],[300,370,620],[350,290,660],[400,220,700],[450,165,735],[500,130,755],[600,95,770],[700,110,760],[760,145,750],[820,190,735],[870,245,700],[910,300,650],[950,380,590],[985,420,540],[1008,450,490]] },
  garibaldi: { rows: 14, girth: 84, eye: [955, 244, 10], pec: [805, 345, 160], fin: 0xff7a30, tail: [4.4, 0.055],
    body: [[205,163,300],[250,169,297],[310,167,310],[360,130,340],[420,95,380],[500,74,408],[580,52,432],[660,36,444],[740,25,440],[800,35,424],[850,55,398],[900,92,376],[940,132,352],[975,186,328],[1000,232,308],[1013,262,288]] },
  giantTrevally: { rows: 38, girth: 62, eye: [927, 239, 13], pec: [770, 280, 230], fin: 0x9aa4a8, tail: [4.4, 0.055],
    body: [[180,212,245],[240,208,248],[280,190,262],[340,150,295],[400,112,325],[460,80,350],[520,62,368],[600,52,366],[700,53,364],[780,68,360],[840,90,358],[900,130,355],[950,185,345],[985,245,336],[1012,295,325]] },
  goatfish: { rows: 12, girth: 66, eye: [900, 198, 15], pec: [785, 245, 130], fin: 0xf6e7a0, tail: [5, 0.075], barbels: [945, 283],
    body: [[190,225,300],[250,215,302],[330,198,306],[420,150,318],[520,122,326],[620,108,328],[720,98,325],[820,110,312],[900,135,298],[950,165,285],[985,200,268],[1005,232,248]] },
  grunt: { rows: 20, girth: 66, eye: [943, 214, 17], pec: [775, 270, 115], fin: 0xf0dc4a, tail: [5.2, 0.06],
    body: [[195,222,300],[300,216,306],[350,209,325],[400,185,345],[450,158,360],[500,132,363],[600,88,361],[700,68,357],[800,62,336],[850,82,322],[900,118,303],[950,165,286],[990,205,263],[1010,235,246]] },
  hawaiianSergeant: { rows: 13, girth: 80, eye: [915, 272, 14], pec: [755, 355, 170], fin: 0xeef0dc, tail: [6, 0.06],
    body: [[205,225,335],[260,205,345],[330,130,390],[420,90,440],[520,65,465],[620,52,472],[720,62,468],[800,95,445],[870,140,410],[930,195,365],[975,245,325],[1005,275,300]] },
  humuhumu: { rows: 17, girth: 84, eye: [797, 120, 12], pec: [735, 275, 95], fin: 0xd8d2c4, tail: [3.1, 0.03], undulate: 0.024,
    body: [[205,180,268],[280,165,300],[360,115,330],[450,75,345],[550,50,358],[650,38,365],[740,42,355],[820,85,325],[900,112,285],[960,135,248],[995,155,215],[1006,165,190]] },
  kelpBass: { rows: 26, girth: 62, eye: [966, 210, 10], pec: [815, 255, 130], fin: 0xb89a78, tail: [3.8, 0.055],
    gill: [856, 212], mouth: [945, 270, 1010, 243], pairs: [[832, 238, .95, 1.05, -2.9, .55, 1.6], [776, 335, .5, .9, -2.5, .3, 1.1]],
    fan: { root: [776, 344], cut: [[712, 335], [794, 342], [776, 392], [746, 437], [712, 467], [700, 440], [705, 390]] },
    body: [[200,165,302],[260,176,298],[310,172,303],[370,152,322],[430,128,334],[500,106,342],[580,95,345],[650,84,344],[720,68,342],[780,67,338],[840,82,328],[900,112,318],[950,152,300],[985,188,278],[1010,226,254]] },
  kelpRock: { rows: 24, girth: 92, eye: [808, 378, 26], pec: [620, 440, 190], fin: 0xb3aa8c, tail: [3.8, 0.05],
    gill: [606, 380], mouth: [925, 438, 1010, 392], trim: [[868, 1024, -1], [676, 770, 1]], pairs: [[628, 452, .94, 1, -2.92, .6, 1.7], [676, 535, .5, .86, -2.45, .3, 1.1]],
    fan: { root: [680, 552], cut: [[556, 540], [692, 552], [668, 592], [620, 652], [588, 702], [548, 732], [516, 705], [533, 640], [553, 580]] },
    body: [[215,365,485],[260,360,478],[300,310,478],[350,240,490],[400,205,505],[450,180,520],[520,160,535],[600,150,545],[670,155,560],[750,185,555],[820,225,540],[880,265,515],[930,305,485],[970,350,465],[1010,395,440]] },
  king: { rows: 22, girth: 78, eye: [925, 345, 12], pec: [885, 440, 150], fin: 0xd8a040, tail: [4.8, 0.04],
    body: [[246,305,455],[300,215,540],[350,152,590],[400,115,625],[500,78,655],[600,60,668],[700,58,662],[760,80,660],[800,108,656],[850,162,648],[900,226,600],[950,305,545],[985,358,488],[1010,398,446]] },
  longnoseButterfly: { rows: 26, girth: 58, eye: [768, 293, 14], pec: [640, 365, 130], fin: 0xeaf4f4, tail: [5.4, 0.035],
    body: [[130,258,325],[160,250,335],[210,150,430],[280,90,455],[380,70,460],[500,75,452],[600,90,440],[680,120,420],[740,190,392],[790,255,360],[840,272,335],[900,282,320],[960,288,312],[1005,292,306]] },
  millet: { rows: 17, girth: 60, eye: [905, 308, 14], pec: [800, 335, 130], fin: 0xffe36a, tail: [5.5, 0.04],
    body: [[135,260,338],[200,262,343],[260,180,390],[330,95,440],[420,55,480],[540,35,498],[660,32,497],[760,45,480],[840,85,440],[900,135,390],[940,200,350],[975,250,310],[1005,280,288]] },
  moorishIdol: { rows: 42, girth: 50, eye: [878, 158, 11], pec: [835, 235, 95], fin: 0xe8f0f2, tail: [4.2, 0.05],
    body: [[430,195,245],[470,190,270],[520,150,345],[600,90,400],[680,70,420],[760,80,415],[820,100,395],[870,140,360],[905,190,310],[930,222,282],[965,240,272],[1003,246,256]] },
  napoleonWrasse: { rows: 13, girth: 82, eye: [907, 163, 10], pec: [745, 320, 150], fin: 0x6f8a6c, tail: [3, 0.05],
    body: [[225,192,368],[300,190,365],[350,150,378],[400,105,402],[450,75,425],[500,50,440],[560,28,450],[640,15,452],[700,22,450],[760,48,445],[820,90,440],[870,130,425],[910,165,400],[950,205,375],[985,238,345],[1010,262,315]] },
  opaleye: { rows: 20, girth: 78, eye: [897, 292, 16], pec: [735, 360, 150], fin: 0xa89460, tail: [4, 0.05],
    body: [[130,292,440],[180,285,412],[230,255,405],[300,198,420],[360,168,440],[430,146,460],[500,133,468],[580,123,474],[660,118,476],[735,120,474],[800,148,458],[850,180,446],[900,215,434],[950,265,424],[985,312,416],[1006,350,402]] },
  parrotfish: { rows: 11, girth: 98, eye: [886, 166, 8], pec: [755, 245, 130], fin: 0xd79a92, tail: [3.7, 0.05],
    body: [[210,170,275],[270,165,290],[340,125,300],[430,75,312],[540,38,318],[650,28,320],[750,38,315],[840,75,298],[910,115,275],[960,150,250],[995,180,230],[1006,205,215]] },
  pilePerch: { rows: 22, girth: 66, eye: [930, 222, 17], pec: [790, 235, 160], fin: 0x8f949c, tail: [4.4, 0.055],
    body: [[230,155,245],[290,152,243],[340,140,250],[400,100,285],[450,65,310],[500,42,325],[580,22,335],[660,18,338],[740,28,332],[800,48,318],[860,85,305],[910,125,290],[950,165,272],[985,200,255],[1010,218,240]] },
  purple: { rows: 17, girth: 74, eye: [963, 336, 10], pec: [800, 395, 140], fin: 0xd89adf, tail: [6.2, 0.07],
    body: [[315,195,370],[380,222,380],[430,214,398],[500,190,436],[550,167,460],[600,148,472],[700,132,481],[750,136,481],[800,152,469],[850,185,447],[900,230,418],[950,275,383],[985,302,345],[1010,309,319]] },
  reefClown: { rows: 22, girth: 64, eye: [932, 204, 10], pec: [770, 212, 125], fin: 0x8a5a30, tail: [6.2, 0.07],
    body: [[225,115,188],[280,106,190],[330,75,200],[400,52,212],[500,40,235],[600,30,265],[700,32,276],[780,46,280],[850,58,276],[900,74,268],[950,98,250],[985,130,225],[1012,165,196]] },
  regalTang: { rows: 42, girth: 66, eye: [897, 112, 12], pec: [800, 215, 110], fin: 0x2f7fe0, tail: [5.4, 0.055],
    body: [[245,150,205],[300,125,222],[350,105,240],[400,85,258],[450,70,270],[500,58,280],[600,42,292],[700,34,296],[780,32,294],[850,48,288],[900,70,278],[950,105,256],[985,140,232],[1010,162,205]] },
  saddle: { rows: 13, girth: 66, eye: [912, 154, 8], pec: [780, 205, 120], fin: 0x5b86c8, tail: [3.4, 0.045],
    body: [[190,102,188],[300,98,205],[400,75,225],[500,55,237],[600,45,242],[700,43,244],[790,50,242],[860,70,232],[920,95,215],[970,130,192],[1005,160,172]] },
  sardine: { rows: 12, girth: 44, eye: [913, 89, 12], pec: [790, 160, 90], fin: 0xaebcc4, tail: [6.8, 0.06],
    body: [[150,92,146],[200,84,150],[280,72,166],[360,58,174],[440,46,182],[520,34,190],[600,28,194],[700,30,196],[780,38,194],[850,45,190],[900,54,184],[950,68,176],[985,84,160],[1010,110,146]] },
  senorita: { rows: 13, girth: 54, eye: [943, 115, 11], pec: [805, 140, 120], fin: 0xd8c070, tail: [4, 0.05],
    body: [[165,46,106],[210,40,111],[260,42,120],[330,44,138],[400,46,149],[470,40,155],[540,31,159],[620,24,164],[700,19,166],[770,18,162],[830,24,154],[880,34,150],[920,46,146],[955,62,136],[985,80,126],[1012,98,113]] },
  sergeant: { rows: 13, girth: 80, eye: [955, 278, 15], pec: [805, 340, 165], fin: 0xdfe6dc, tail: [6, 0.06],
    body: [[262,212,338],[310,206,342],[360,172,364],[400,120,400],[450,88,440],[500,70,468],[560,50,481],[620,41,484],[700,37,490],[750,47,492],[800,77,481],[850,112,462],[900,166,436],[950,228,396],[985,285,364],[1010,322,344]] },
  sheephead: { rows: 17, girth: 70, eye: [878, 117, 12], pec: [735, 205, 160], fin: 0xe0937a, tail: [4.2, 0.06],
    gill: [726, 172], mouth: [872, 238, 1006, 166], pairs: [[722, 196, .95, 1, -2.75, .6, 1], [668, 282, .45, .62, -2.6, .3, .7]],
    fan: { root: [715, 228], cut: [[688, 232], [722, 226], [748, 262], [780, 300], [786, 372], [750, 390], [690, 387], [622, 362], [634, 310], [670, 270]] },
    body: [[170,140,275],[220,150,265],[300,140,260],[350,105,264],[400,80,275],[450,62,286],[520,45,284],[600,28,290],[700,15,292],[780,12,272],[850,22,252],[900,48,238],[950,95,215],[985,122,190],[1012,142,162]] },
  squirrel: { rows: 10, girth: 62, eye: [895, 153, 24], pec: [715, 205, 115], fin: 0xe8a090, tail: [5.4, 0.055],
    body: [[200,74,132],[250,74,146],[300,60,168],[350,45,185],[400,38,198],[500,22,210],[600,14,215],[700,16,217],[780,22,217],[850,38,208],[900,55,193],[950,85,175],[985,115,157],[1010,132,146]] },
  stripedPerch: { rows: 22, girth: 68, eye: [921, 227, 15], pec: [770, 265, 160], fin: 0xb08a78, tail: [4.4, 0.055],
    body: [[235,150,270],[290,145,265],[340,132,290],[380,110,325],[420,75,350],[480,45,378],[560,22,392],[640,14,398],[720,22,392],[780,48,378],[840,85,360],[890,125,332],[930,165,305],[960,200,290],[985,225,284]] },
  twoBand: { rows: 22, girth: 80, eye: [976, 275, 13], pec: [765, 312, 140], fin: 0xf8b040, tail: [6, 0.065],
    body: [[235,172,326],[290,183,330],[340,168,355],[400,146,385],[450,115,410],[500,86,430],[560,64,450],[640,42,470],[720,24,490],[800,18,478],[850,46,450],[900,90,420],[950,140,395],[980,190,374],[1000,238,346],[1012,288,320]] },
  vermilionRock: { rows: 25, girth: 78, eye: [963, 273, 16], pec: [790, 320, 150], fin: 0xd8552c, tail: [3.8, 0.05],
    gill: [806, 262], mouth: [948, 312, 1010, 284], pairs: [[806, 322, .94, .92, -2.9, .62, 1.75], [706, 372, .5, .9, -2.5, .3, 1.15]],
    fan: { root: [704, 384], cut: [[636, 374], [716, 382], [712, 415], [680, 482], [650, 535], [610, 574], [576, 545], [578, 470], [598, 410]] },
    body: [[230,235,325],[290,225,335],[350,190,345],[420,160,352],[500,130,360],[580,115,365],[680,100,375],[760,95,385],[840,110,375],[880,135,362],[920,170,345],[960,205,325],[990,235,305],[1012,262,290]] },
  whitetipShark: { girth: 60, eye: [996, 227, 5], pec: [872, 236, 150], fin: 0x4b4b4c, tail: [2.6, 0.06], wings: 170,
    body: [[232,156,198],[300,145,206],[350,133,217],[400,125,220],[450,122,228],[500,118,237],[550,119,241],[600,118,244],[650,119,247],[700,122,250],[750,132,256],[800,144,265],[850,158,274],[900,173,278],[950,190,268],[985,203,252],[1011,220,238]] },
  yellowtail: { rows: 42, girth: 74, eye: [868, 212, 14], pec: [768, 332, 155], fin: 0x8d8a80, tail: [4.6, 0.045],
    body: [[250,276,340],[300,265,331],[340,212,342],[400,142,375],[450,96,395],[500,66,410],[550,45,420],[620,30,430],[700,22,432],[750,34,428],[800,62,410],[850,100,385],[900,150,367],[930,195,363],[960,245,362],[990,295,360],[1012,318,344]] },
  yellowtailSnapper: { rows: 20, girth: 64, eye: [916, 134, 11], pec: [780, 190, 110], fin: 0xf4e27a, tail: [4.6, 0.065],
    body: [[272,108,198],[340,107,192],[400,92,214],[450,72,232],[500,50,240],[550,33,244],[600,22,248],[700,13,254],[750,16,257],[800,28,258],[850,52,255],[900,85,247],[950,126,228],[990,160,202],[1010,176,186]] },
  yellowTang: { rows: 42, girth: 70, eye: [866, 201, 15], pec: [835, 372, 135], fin: 0xffdf3a, tail: [4.8, 0.045],
    body: [[215,295,402],[250,290,395],[310,220,440],[400,150,490],[500,95,520],[600,60,532],[700,50,525],[780,75,490],[840,130,440],[885,190,392],[920,248,362],[960,282,345],[995,300,330],[1006,312,320]] },
};

const WIDTH = 1024;
const UNIT = 990; // skin pixels per body length
const { lerp, clamp, smoothstep } = THREE.MathUtils;
const cache = new Map();

export function loadPhotoAnimal(id) {
  const build = id === "greenTurtle" ? loadTurtle : fish[id] && loadFish;
  if (!build) return null;
  if (!cache.has(id)) {
    cache.set(id, build(id).catch((error) => {
      console.warn("Photo skin unavailable", id, error);
      return null;
    }));
  }
  return cache.get(id);
}

const loadSkin = (file, v = 1) => new THREE.TextureLoader().loadAsync(`skins/${file}?v=${v}`);

// One horizontal band of a stacked skin, counted from the top.
function band(texture, index, count, color) {
  const t = texture.clone();
  t.repeat.set(1, 1 / count);
  t.offset.set(0, (count - 1 - index) / count);
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

function stationAt(rows, x) {
  const i = clamp(rows.findIndex((r) => r[0] >= x), 1, rows.length - 1);
  const a = rows[i - 1], b = rows[i];
  const before = rows[i - 2] || a, after = rows[i + 1] || b;
  const span = b[0] - a[0];
  const u = clamp((x - a[0]) / span, 0, 1), v = 1 - u;
  return [1, 2].map((k) => {
    const left = (span * (b[k] - before[k])) / (b[0] - before[0]);
    const right = (span * (after[k] - a[k])) / (after[0] - a[0]);
    return a[k] * v * v * (1 + 2 * u) + b[k] * u * u * (3 - 2 * u) + u * v * (v * left - u * right);
  });
}

function surface(nx, ny, place) {
  const position = [], uv = [], index = [];
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= ny; j++) {
      const [p, t] = place(i / nx, j / ny);
      position.push(...p);
      uv.push(...t);
      if (i < nx && j < ny) {
        const a = i * (ny + 1) + j, b = a + ny + 1;
        index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  // Every other row and column is plenty for a shadow.
  if (nx % 2 === 0 && ny % 2 === 0 && nx * ny > 2000) {
    const few = [], row = ny + 1;
    for (let i = 0; i < nx; i += 2) for (let j = 0; j < ny; j += 2) {
      const a = i * row + j, b = a + 2 * row;
      few.push(a, a + 2, b, b, a + 2, b + 2);
    }
    const coarse = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(g.attributes)) coarse.setAttribute(name, attribute);
    coarse.setIndex(few);
    sunStandIns.set(g, coarse);
  }
  return g;
}

// A pale ray pattern shared by every beating pectoral fin.
let rays;
function rayTexture() {
  if (rays) return rays;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const fade = g.createLinearGradient(0, 0, 128, 0);
  fade.addColorStop(0, "rgba(255,255,255,.8)");
  fade.addColorStop(0.7, "rgba(255,255,255,.34)");
  fade.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = fade;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = fade;
  g.lineWidth = 2;
  for (let y = 4; y < 128; y += 8) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke();
  }
  rays = new THREE.CanvasTexture(c);
  rays.colorSpace = THREE.SRGBColorSpace;
  return rays;
}

const sheet = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.round(w), height: Math.round(h) });
const paint = (canvas, color) => {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
};
const outline = (g, points, x = 0, y = 0) => {
  g.beginPath();
  for (const [px, py] of points) g.lineTo(px - x, py - y);
  g.closePath();
  g.fill();
};

// The photographed iris under a clear, bulging cornea. The pupil is repainted to remove the camera flash.
const EYE = 1.75; // pupil radii covered
function eyeMaterial(skin, [x, y, pupil]) {
  const c = sheet(160, 160), g = c.getContext("2d", { willReadFrequently: true }), R = pupil * EYE, px = 80 / EYE;
  g.drawImage(skin, x - R, y - R, 2 * R, 2 * R, 0, 0, 160, 160);
  const data = g.getImageData(0, 0, 160, 160).data, iris = [0, 0, 0];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * 2 * Math.PI, at = (Math.round(80 + Math.sin(a) * px * 1.5) * 160 + Math.round(80 + Math.cos(a) * px * 1.5)) * 4;
    for (let k = 0; k < 3; k++) iris[k] += data[at + k] / 48;
  }
  const tone = (k, gold, alpha) => `rgba(${iris.map((v, i) => Math.round(Math.min(255, lerp(v, [214, 164, 92][i], gold) * k))).join()},${alpha})`;
  g.translate(80, 80);
  const ring = g.createRadialGradient(0, 0, 0, 0, 0, px * 1.55);
  for (const [at, color] of [[0, "#020304"], [0.54, "#040506"], [0.6, tone(0.35, 0.3, 1)], [0.645, tone(0.95, 0.75, 1)], [0.7, tone(0.7, 0.45, 0.85)], [0.82, tone(0.7, 0.2, 0.35)], [1, tone(0.8, 0, 0)]]) ring.addColorStop(at, color);
  g.fillStyle = ring;
  g.fillRect(-80, -80, 160, 160);
  for (let i = 0; i < 90; i++) {
    const a = i * 2.39996, from = px * (1.02 + 0.1 * ((i * 7) % 5) / 5), to = px * (1.2 + 0.3 * ((i * 3) % 7) / 7);
    g.strokeStyle = i % 2 ? tone(1.5, 0.4, 0.22) : tone(0.25, 0, 0.25);
    g.beginPath(); g.moveTo(Math.cos(a) * from, Math.sin(a) * from); g.lineTo(Math.cos(a) * to, Math.sin(a) * to); g.stroke();
  }
  return new THREE.MeshPhysicalMaterial({ map: paint(c, true), roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.8, side: THREE.DoubleSide });
}

// Thin membranes glow when the sun is behind them.
export const glowThrough = (shader, tail = [-9, 0]) => {
  // Not where the tail meets the thick body.
  shader.uniforms.uTailRoot = { value: tail };
  shader.fragmentShader = "uniform vec2 uTailRoot;\n" + shader.fragmentShader;
  shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    for (int i = 0; i < NUM_DIR_LIGHTS; i++) reflectedLight.directDiffuse += pow(material.diffuseColor, vec3(1.35)) * RECIPROCAL_PI * directionalLights[i].color * max(0.0, -dot(normal, directionalLights[i].direction)) * 0.8 * max(1.0 - smoothstep(uTailRoot.x - 0.12, uTailRoot.x, vBioLocalPos.x), smoothstep(0.04, 0.11, abs(vBioLocalPos.y - uTailRoot.y)));
    #endif`);
};

// Fins are clear skin stretched between jointed rays that split towards the edge. aRay: across the rays,
// counted in rays, and how far out from the body.
export const finRays = (shader, clear, long = 1) => {
  shader.vertexShader = "attribute vec2 aRay;\nvarying vec2 vRay;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvRay = aRay;");
  shader.uniforms.uSheer = { value: clear };
  shader.fragmentShader = "varying vec2 vRay;\nuniform float uSheer;\n" + shader.fragmentShader
    .replace("#include <alphatest_fragment>", `
    float rayWide = fwidth(vRay.x), raySeen = 1.0 - smoothstep(0.16, 0.5, rayWide), rayRoot = 1.0 - smoothstep(0.0, 0.055, vRay.y);
    float rayBend = vRay.x + 0.1 * sin(vRay.y * 31.0 + floor(vRay.x) * 1.7);
    // No two rays are equally stout.
    float rayBold = 0.72 + 0.28 * sin(vRay.x * 2.3 + 1.3 * sin(vRay.x * 0.71));
    float rayFork = smoothstep(0.045, 0.13, vRay.y);
    float rayOne = 0.5 + 0.5 * cos(6.2832 * rayBend), rayTwo = 0.5 + 0.5 * cos(12.5664 * rayBend);
    float ray = mix(0.5, mix(rayOne * rayOne, 0.25 * rayOne + 0.75 * rayTwo, rayFork), raySeen * rayBold);
    float rayJoint = smoothstep(0.36, 0.5, abs(fract(vRay.y * 70.0 + 0.12 * sin(vRay.x * 2.1)) - 0.5)) * raySeen * (1.0 - smoothstep(0.08, 0.3, fwidth(vRay.y) * 70.0)) * ray;
    if (diffuseColor.a < 0.08) discard;
    diffuseColor.a = smoothstep(0.12, 0.6, diffuseColor.a) * mix(mix(1.0 - uSheer * smoothstep(0.02, 0.3, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))), 0.98, ray), 1.0, rayRoot);
    diffuseColor.rgb *= mix(0.84, 1.04, ray) * (1.0 - 0.08 * rayJoint);`)
    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
    {
      // The slope across a ray is known exactly, so crests stay smooth
      float a = 6.2832 * rayBend, rise = mix(-6.2832 * rayOne * sin(a), -0.7854 * sin(a) - 4.7124 * sin(2.0 * a), rayFork);
      rise *= 0.0013 * rayBold * (1.0 - smoothstep(0.08, 0.3, rayWide)) * (1.0 - 0.6 * rayRoot) * modelRay.x;
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
      float det = dot(sx, r1) * faceDirection;
      normal = normalize(abs(det) * normal - sign(det) * rise * (dFdx(vRay.x) * r1 + dFdy(vRay.x) * r2));
    }`);
  // Relief keeps its proportions on large and small animals.
  shader.vertexShader = "varying vec3 modelRay;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nmodelRay = vec3(length(modelMatrix[0].xyz) * " + long.toFixed(1) + ", 0.0, 0.0);\n#ifdef USE_INSTANCING\nmodelRay.x *= length(instanceMatrix[0].xyz);\n#endif");
  shader.fragmentShader = "varying vec3 modelRay;\n" + shader.fragmentShader;
};

// Wet skin: a clear coat broken up by the scales, a belly turned from the light, and the shade of the side fins.
export const wetSkin = (shader, shade) => {
  shader.uniforms.uShade = { value: shade };
  shader.fragmentShader = "uniform vec4 uShade[2];\n" + shader.fragmentShader
    .replace("#include <clearcoat_normal_fragment_maps>", "#include <clearcoat_normal_fragment_maps>\nclearcoatNormal = normalize(mix(clearcoatNormal, normal, 0.7));")
    .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
    float underFin = 1.0;
    for (int i = 0; i < 2; i++) if (uShade[i].w > 0.0) {
      vec2 d = vBioLocalPos.xy - uShade[i].xy, along = vec2(cos(uShade[i].z), sin(uShade[i].z));
      vec2 q = vec2(dot(d, along) / uShade[i].w - 0.42, dot(d, vec2(-along.y, along.x)) / uShade[i].w);
      underFin *= 1.0 - 0.52 * exp(-dot(q * vec2(2.3, 3.4), q * vec2(2.3, 3.4)));
    }
    float skyward = normalize(vBioWorldNormal).y;
    reflectedLight.indirectDiffuse *= mix(0.56, 1.24, smoothstep(-0.85, 0.7, skyward)) * underFin;
    reflectedLight.directDiffuse *= mix(1.0, underFin, 0.7);
    reflectedLight.indirectSpecular *= underFin * mix(0.35, 1.0, smoothstep(-0.7, 0.4, skyward));`);
};

const cornea = new THREE.MeshPhysicalMaterial({
  color: 0x050607, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3,
});
const glint = new THREE.MeshBasicMaterial({ color: 0xf4fdff });
function eyeball(radius, side) {
  const eye = new THREE.Group();
  eye.userData.noSunShadow = true;
  const lens = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), cornea);
  lens.scale.z = 0.45;
  const spark = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.17, 8, 6), glint);
  spark.position.set(radius * 0.3, radius * 0.38, side * radius * 0.4);
  eye.add(lens, spark);
  return eye;
}

// A stiff, swept pectoral with real thickness: skin-coloured above, pale beneath, dark at the tip.
function blade({ wings, pec, fin }, side) {
  const shade = [], top = new THREE.Color(fin), pale = new THREE.Color(0xc9c8c2), dusk = new THREE.Color(0x35363a), c = new THREE.Color();
  const g = surface(16, 20, (u, v) => {
    const a = v * 2 * Math.PI, chord = pec[2] * 0.62 * Math.sqrt(Math.max(0, 1 - u ** 1.7)) * (1 - 0.42 * u) + 1;
    const x = -pec[2] * (0.1 + 0.62 * u + 0.16 * u * u) - (0.5 - 0.5 * Math.cos(a)) * chord;
    const y = Math.sin(a) * (9 * (1 - u) + 1) * (0.6 + 0.4 * Math.cos(a)) - wings * (0.2 * u + 0.16 * u * u);
    c.copy(top).lerp(pale, smoothstep(-Math.sin(a), -0.15, 0.4)).lerp(dusk, 0.55 * smoothstep(u, 0.6, 1));
    shade.push(c.r, c.g, c.b);
    return [[x / UNIT, y / UNIT, (side * (wings * u - 14)) / UNIT], [u, v]];
  });
  g.setAttribute("color", new THREE.Float32BufferAttribute(shade, 3));
  if (side > 0) return g;
  const index = g.index.array;
  for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
  g.computeVertexNormals();
  return g;
}

// A side fin lifted out of the photograph: a cupped sheet around its hinge.
function cutFan(image, height, { root, cut }) {
  const xs = cut.map((p) => p[0]), ys = cut.map((p) => p[1]);
  const x0 = Math.min(...xs) - 4, y0 = Math.min(...ys) - 4, w = Math.max(...xs) + 4 - x0, h = Math.min(height, Math.max(...ys) + 4) - y0;
  const colour = sheet(w, h), alpha = sheet(w, h), mask = sheet(w, h);
  colour.getContext("2d").drawImage(image, x0, y0, w, h, 0, 0, w, h);
  const m = mask.getContext("2d"), a = alpha.getContext("2d");
  m.fillRect(0, 0, w, h);
  m.filter = "blur(2px)";
  m.fillStyle = "#fff";
  outline(m, cut, x0, y0);
  a.drawImage(image, x0, y0 + height, w, h, 0, 0, w, h);
  a.globalCompositeOperation = "multiply";
  a.drawImage(mask, 0, 0);
  const map = paint(colour, true);
  // Lie of the fin in the photograph, from its hinge to its middle.
  const lie = Math.atan2(root[1] - ys.reduce((p, q) => p + q) / ys.length, xs.reduce((p, q) => p + q) / xs.length - root[0]);
  const ax = Math.cos(lie), ay = Math.sin(lie);
  const geometry = (side, widen) => {
    const rays = [], g = surface(18, 18, (u, v) => {
    const px = (x0 + u * w - root[0]) / UNIT, py = (root[1] - y0 - v * h) / UNIT;
    const along = px * ax + py * ay, over = (py * ax - px * ay) * widen, x = along * ax - over * ay, y = along * ay + over * ax;
    const r = Math.hypot(x, y), across = r && Math.asin(clamp(over / r, -1, 1));
    rays.push((across / widen) * 15, r);
    return [[x, y, side * (0.55 * r * r - 0.16 * r * across * across)], [u, 1 - v]];
    });
    g.setAttribute("aRay", new THREE.Float32BufferAttribute(rays, 2));
    return g;
  };
  return { geometry, lie, material: new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.0035, alphaMap: paint(alpha, false), transparent: true, forceSinglePass: true, roughness: 0.38, envMapIntensity: 0.6, side: THREE.DoubleSide }) };
}

// Which way the rays run in each unpaired fin, read from the photograph: every stretch of fin votes with the
// streaks in it, against the usual backward sweep where the picture is unclear.
function layRays(image, height, rows, fins) {
  const c = sheet(WIDTH / 2, height / 2), g = c.getContext("2d", { willReadFrequently: true }), W = c.width, H = c.height;
  g.drawImage(image, 0, 0, WIDTH, height, 0, 0, W, H);
  const photo = g.getImageData(0, 0, W, H).data;
  g.drawImage(image, 0, height, WIDTH, height, 0, 0, W, H);
  const shape = g.getImageData(0, 0, W, H).data, light = (x, y) => photo[(y * W + x) * 4 + 1], solid = (x, y) => shape[(y * W + x) * 4] > 200;
  const first = rows[0][0], last = rows.at(-1)[0], STEP = 48, n = Math.ceil(WIDTH / STEP) + 1;
  const vote = [0, 1].map(() => Array.from({ length: n }, () => [0, 0, 0]));
  for (let y = 3; y < H - 3; y += 2) for (let x = Math.ceil(first / 2); x < W - 3; x += 2) {
    const [top, base] = stationAt(rows, Math.min(last, x * 2)), above = y * 2 < top - 8;
    if (!above && y * 2 < base + 8) continue;
    if (!(solid(x, y) && solid(x - 3, y) && solid(x + 3, y) && solid(x, y - 3) && solid(x, y + 3))) continue;
    const gx = light(x + 1, y) - light(x - 1, y), gy = light(x, y + 1) - light(x, y - 1), v = vote[above ? 0 : 1][Math.round((x * 2) / STEP)];
    v[0] += gx * gx - gy * gy; v[1] += 2 * gx * gy; v[2] += gx * gx + gy * gy;
  }
  // Backward lean of the rays, as pixels astern for each pixel outward
  const lean = vote.map((side, k) => {
    const raw = side.map(([a, b, sum]) => {
      const sure = sum ? Math.hypot(a, b) / sum : 0, across = Math.atan2(b, a) / 2; // direction of strongest change
      const slope = Math.tan(across) * (k ? 1 : -1);
      return [clamp(Number.isFinite(slope) ? slope : 0.7, 0.3, 1.5), Math.min(1, sum / 4e4) * sure ** 2 + 1e-3];
    });
    return raw.map((_, i) => {
      let t = 0.7 * 0.12, w = 0.12;
      for (let j = 0; j < n; j++) { const q = raw[j][1] * Math.exp(-(((i - j) / 3) ** 2)); t += raw[j][0] * q; w += q; }
      return t / w;
    });
  });
  const leanAt = (k, x) => { const f = clamp(x / STEP, 0, n - 1.001), i = Math.floor(f); return lerp(lean[k][i], lean[k][i + 1], f - i); };
  const [t0, b0] = stationAt(rows, first), hub = [first + (b0 - t0) * 0.75, (t0 + b0) / 2], uv = fins.attributes.uv, out = [];
  for (let i = 0; i < uv.count; i++) {
    const x = uv.getX(i) * WIDTH, y = (1 - uv.getY(i)) * height;
    if (x < first) {
      out.push((Math.atan2(y - hub[1], hub[0] - x) * 210) / 15, Math.max(0, first - x) / UNIT);
      continue;
    }
    const [top, base] = stationAt(rows, Math.min(last, x)), k = y < (top + base) / 2 ? 0 : 1, high = Math.max(0, k ? y - base : top - y);
    let s = x;
    for (let j = 0; j < 4; j++) s = x + high * leanAt(k, s);
    out.push(s / 15, high / UNIT);
  }
  return out;
}

async function loadFish(id) {
  const spec = fish[id];
  const skin = await loadSkin(id + ".webp");
  const height = skin.image.height / 2;
  const rows = spec.body;
  const deepest = Math.max(...rows.map((r) => r[2] - r[1]));
  const middle = stationAt(rows, 600).reduce((a, b) => a + b) / 2;
  const first = rows[0][0], last = rows.at(-1)[0];
  const point = (x, y, z) => [(x - WIDTH / 2) / UNIT, (middle - y) / UNIT, z / UNIT];
  const girthAt = (x) => {
    const [top, base] = stationAt(rows, x);
    return spec.girth * Math.pow(Math.max(0, base - top) / deepest, 0.72) *
      lerp(0.35, 1, smoothstep(x, first, first + 230));
  };
  const flankAt = (x, y) => {
    const [top, base] = stationAt(rows, x);
    return girthAt(x) * Math.sqrt(Math.max(0, 1 - ((2 * y - top - base) / (base - top)) ** 2));
  };

  // Unpaired fins only: rims of background around the body and any side fin are taken out of the silhouette.
  const map = band(skin, 0, 2, true);
  let alphaMap = band(skin, 1, 2, false);
  if (!spec.wings) {
    const c = sheet(WIDTH, height), g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(skin.image, 0, height, WIDTH, height, 0, 0, WIDTH, height);
    g.fillStyle = "#fff";
    if (spec.mend) outline(g, spec.mend);
    const shape = g.getImageData(0, 0, WIDTH, height), solid = (x, y) => y >= 0 && y < height && shape.data[(y * WIDTH + x) * 4] > 127;
    const run = [], from = Math.ceil(first), to = Math.floor(last);
    for (let x = from; x <= to; x++) {
      const [top, base] = stationAt(rows, x).map(Math.round);
      let up = 0, down = 0;
      while (solid(x, top - up - 1)) up++;
      while (solid(x, base + down + 1)) down++;
      run.push([top, base, up, x < spec.eye[0] - 30 ? down : 0]);
    }
    // Keep a rim only where it grows into a fin.
    const isFin = [2, 3].map((k) => {
      const keep = new Array(run.length).fill(false);
      for (let i = 0; i < run.length; i++) {
        let end = i, most = 0;
        while (end < run.length && run[end][k] > 2) most = Math.max(most, run[end++][k]);
        if (most >= 16) keep.fill(true, i, end);
        i = Math.max(i, end);
      }
      return keep;
    });
    g.fillStyle = "#000";
    run.forEach(([top, base, up, down], i) => {
      if (!isFin[0][i]) g.fillRect(from + i, top - up - 2, 1, up + 7);
      if (!isFin[1][i]) g.fillRect(from + i, base - 5, 1, down + 7);
    });
    g.fillRect(to - 3, 0, WIDTH, height);
    // No fin grows under the chin.
    for (let x = Math.max(from, Math.round(spec.eye[0] - 48)); x <= to; x++) g.fillRect(x, run[x - from][1] - 5, 1, height);
    for (const [x0, x1, way] of spec.trim || []) for (let x = Math.max(from, x0); x < Math.min(to, x1); x++) {
      const [top, base] = run[x - from];
      g.fillRect(x, way < 0 ? 0 : base - 5, 1, way < 0 ? top + 5 : height);
    }
    if (spec.fan) for (const [x] of run.entries()) {
      const px = from + x, xs = spec.fan.cut.map((p) => p[0]);
      if (px > Math.min(...xs) - 12 && px < Math.max(...xs) + 12) g.fillRect(px, run[x][1] - 5, 1, height);
    }
    alphaMap = paint(c, false);
  }
  const bodyMat = spec.wings ? new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.0007, roughness: 0.5, metalness: 0, envMapIntensity: 0.5 })
    : new THREE.MeshPhysicalMaterial({ map, bumpMap: map, bumpScale: 0.0013, roughness: 0.56, metalness: 0, envMapIntensity: 0.8, clearcoat: 0.42, clearcoatRoughness: 0.28 });
  // Median fins are cut out and write depth. The sheer pectorals blend, in the fixed order OceanStage sets.
  const finMat = new THREE.MeshStandardMaterial({
    map, bumpMap: map, alphaMap, side: THREE.DoubleSide,
    ...(spec.wings ? { bumpScale: 0.0016, alphaTest: 0.3, alphaToCoverage: true, roughness: 0.6, envMapIntensity: 0.55 } : { bumpScale: 0.0032, transparent: true, forceSinglePass: true, roughness: 0.42, envMapIntensity: 0.6 }),
  });
  const pecMat = spec.wings ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, envMapIntensity: 0.4 }) : new THREE.MeshStandardMaterial({
    map: rayTexture(), color: spec.fin, transparent: true, opacity: 0.62, roughness: 0.42,
    side: THREE.DoubleSide, depthWrite: false,
  });

  const NX = spec.gill ? 190 : 110, NY = spec.gill ? 72 : 48;
  // The gill cover stands proud of the shoulder, the socket rings the eye and the lips part.
  const cover = (x, y) => {
    if (!spec.gill) return 0;
    const [gx, gy] = spec.gill, ahead = x - gx - 62 * ((y - gy) / 110) ** 2;
    return smoothstep(ahead, -5, 7) * (1 - smoothstep(ahead, 20, 170)) * (1 - smoothstep(Math.abs(y - gy), 70, 125));
  };
  const relief = (x, y) => {
    if (!spec.gill) return 0;
    const [ex, ey, er] = spec.eye, [ax, ay, bx, by] = spec.mouth;
    const k = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1);
    const lip = Math.hypot(x - lerp(ax, bx, k), y - lerp(ay, by, k)), socket = Math.hypot(x - ex, y - ey) / er;
    return 8 * cover(x, y) + 5 * Math.exp(-(((socket - 1.9) / 0.5) ** 2)) - 5 * Math.exp(-((lip / 6) ** 2)) + 3 * Math.exp(-(((lip - 14) / 7) ** 2));
  };
  const body = surface(NX, NY, (u, v) => {
    const x = lerp(first, last, u);
    const [top, base] = stationAt(rows, x);
    const a = v * 2 * Math.PI, side = Math.sin(a);
    const nose = Math.min(1, Math.sqrt(70 * (1 - u))), stalk = Math.min(1, Math.sqrt(16 * u));
    const y = (top + base) / 2 - Math.cos(a) * (base - top) * 0.5 * nose;
    // The photograph is darkest at its very edge, so the skin there is taken from just inside it.
    const inset = spec.wings ? 0 : 0.08 * Math.cos(a) ** 6 * nose;
    const z = side * girthAt(x) * nose * stalk + Math.sign(side) * relief(x, y) * Math.min(1, 2 * Math.abs(side)) * nose;
    return [point(x, y, z), [x / WIDTH, 1 - lerp(y, (top + base) / 2, inset) / height]];
  });
  if (!spec.wings) {
    // Lay the scales out in rows that narrow with the body, so they shrink towards the tail.
    const lay = new Float32Array((NX + 1) * (NY + 1) * 3), half = NY / 2, face = spec.gill ? spec.gill[0] + 20 : spec.pec[0] + 45;
    const arcs = Array.from({ length: NX + 1 }, (_, i) => {
      const x = lerp(first, last, i / NX), [top, base] = stationAt(rows, x), g = girthAt(x), arc = [0];
      for (let j = 1; j <= half; j++) {
        const a = ((j - 0.5) / half) * Math.PI;
        arc.push(arc[j - 1] + (Math.PI / half) * Math.hypot(Math.sin(a) * (base - top) * 0.5, Math.cos(a) * g));
      }
      return arc;
    });
    const count = spec.rows || 24, widest = Math.max(...arcs.map((a) => a[half])) / count;
    let along = 0;
    for (let i = NX; i >= 0; i--) {
      const size = Math.max(arcs[i][half] / count, widest * 0.42), x = lerp(first, last, i / NX);
      along += (last - first) / NX / size;
      const cover = lerp(1, 0.3, smoothstep(x, face - 30, face + 40)) * (1 - smoothstep(x, spec.eye[0] - 20, last - 10)) * lerp(0.2, 1, smoothstep(x, first, first + 45));
      for (let j = 0; j <= NY; j++) {
        const row = arcs[i][j <= half ? j : NY - j];
        lay.set([along, (row - arcs[i][half] / 2) / size, cover], (i * (NY + 1) + j) * 3);
      }
    }
    body.setAttribute("aScale", new THREE.BufferAttribute(lay, 3));
  }
  if (spec.gill) {
    const at = body.attributes.position, weight = new Float32Array(at.count);
    for (let i = 0; i < at.count; i++) weight[i] = Math.sign(at.getZ(i)) * cover(at.getX(i) * UNIT + WIDTH / 2, middle - at.getY(i) * UNIT);
    body.setAttribute("aGill", new THREE.BufferAttribute(weight, 1));
  }
  // Turn the rim's normals sideways so the flank shades continuously into the fins.
  const normal = body.attributes.normal, n = new THREE.Vector3(), m = new THREE.Vector3();
  for (let i = 0; i < normal.count; i++) {
    const j = i % (NY + 1);
    if (!j) {
      // Close the seam along the spine.
      n.fromBufferAttribute(normal, i).add(m.fromBufferAttribute(normal, i + NY)).normalize();
      normal.setXYZ(i, n.x, n.y, n.z); normal.setXYZ(i + NY, n.x, n.y, n.z);
    }
    if (spec.wings) continue; // a shark is round-backed
    const across = Math.sin((j / NY) * 2 * Math.PI);
    n.fromBufferAttribute(normal, i).lerp(m.set(0, 0, Math.sign(across) || 1), 0.3 - 0.25 * Math.abs(across)).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  // The median plane carries the tail and unpaired fins, rippling away from the body.
  // It stops short of a shark's bare head.
  const fins = surface(120, 44, (u, v) => {
    const x = lerp(5, spec.wings ? 780 : WIDTH - 5, u), y = lerp(5, height - 5, v); // stay clear of the band seam
    const [top, base] = stationAt(rows, clamp(x, first, last));
    const reach = Math.max(0, top - y, y - base, (first - x) * 0.6);
    return [point(x, y, reach * 0.07 * Math.sin(x * 0.045 + y * 0.012)), [x / WIDTH, 1 - y / height]];
  });

  if (!spec.wings) fins.setAttribute("aRay", new THREE.Float32BufferAttribute(layRays(skin.image, height, rows, fins), 2));

  const parts = [[body, bodyMat], [fins, finMat]].map(([g, m]) => new THREE.Mesh(g, m));
  const pecs = [], eyeMat = eyeMaterial(skin.image, spec.eye), fan = spec.fan && cutFan(skin.image, height, spec.fan);
  for (const side of [-1, 1]) {
    const [ex, ey, er] = spec.eye;
    const eye = new THREE.Mesh(surface(9, 30, (u, v) => {
      const a = v * 2 * Math.PI, x = Math.cos(a) * u, y = Math.sin(a) * u, R = er * EYE;
      const lift = flankAt(ex + x * R, ey + y * R) + relief(ex + x * R, ey + y * R) + 0.6 + R * 0.4 * Math.sqrt(1 - Math.min(1, u * u));
      return [point(ex + x * R, ey + y * R, side * lift), [0.5 + x / 2, 0.5 - y / 2]];
    }), eyeMat);
    eye.userData.noSunShadow = true;
    parts.push(eye);

    if (fan) {
      // The same fin serves as the broad pectoral and, smaller, as the pelvic beneath it.
      for (const [k, [x, y, z, size, angle, out, widen]] of spec.pairs.entries()) {
        const fin = new THREE.Mesh(fan.geometry(side, widen), fan.material);
        const [top, base] = stationAt(rows, x), turn = Math.atan2(Math.sin(angle - fan.lie), Math.cos(angle - fan.lie));
        fin.position.fromArray(point(x, Math.min(y, base - 4), side * z * flankAt(x, clamp(y, top, base - 12))));
        fin.scale.setScalar(size);
        fin.rotation.set(0, side * out, turn, "YZX");
        fin.userData = { pectoral: side, out, fan: true, stroke: k ? 0.6 : 1 };
        pecs.push(fin);
      }
      continue;
    }

    const [px, py, reach] = spec.pec;
    const rays = [], web = spec.wings ? blade(spec, side) : surface(10, 12, (u, v) => {
      const a = (v - 0.62) * 1.25, r = (u * reach * (0.82 + 0.18 * Math.sin(v * Math.PI))) / UNIT;
      rays.push(v * 13, r);
      return [[-Math.cos(a) * r, -Math.sin(a) * r - ((v - 0.5) * 16) / UNIT, side * 0.012 * Math.sin(u * 2.4)], [u, v]];
    });
    if (!spec.wings) web.setAttribute("aRay", new THREE.Float32BufferAttribute(rays, 2));
    const pec = new THREE.Mesh(web, pecMat);
    pec.position.fromArray(point(px, py, side * (flankAt(px, py) + 1)));
    pec.userData.pectoral = side;
    pecs.push(pec);

    if (spec.barbels) {
      const [bx, by] = spec.barbels;
      const curve = new THREE.CatmullRomCurve3([[0, 0, 3], [-14, 26, 9], [-42, 46, 13]].map(([x, y, z]) =>
        new THREE.Vector3().fromArray(point(bx + x, by + y - 12, side * z))));
      parts.push(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0032, 6),
        new THREE.MeshStandardMaterial({ color: 0xf1e3cf, roughness: 0.5 })));
    }
  }
  return { photo: true, spec, bodyMat, finMat, pecMat, parts, pecs, eyeMat, fan, tailRoot: point(first, (rows[0][1] + rows[0][2]) / 2, 0).slice(0, 2) };
}

// Green turtle: a photograph from directly above, raised by a relief map (tools/turtle_relief.py).
// Relief channels: height above the centreline, depth below it, carapace mask.
async function loadTurtle() {
  const [skin, relief] = await Promise.all([loadSkin("greenTurtle.webp", 3), loadSkin("greenTurtle-height.png", 3)]);
  const height = skin.image.height / 3;
  const canvas = document.createElement("canvas");
  const w = (canvas.width = relief.image.width), h = (canvas.height = relief.image.height);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(relief.image, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;
  const cell = (i, j, k) => data[(clamp(j, 0, h - 1) * w + clamp(i, 0, w - 1)) * 4 + k] / 255;
  const relief3 = (px, py, k) => {
    const x = (px / WIDTH) * w - 0.5, y = (py / height) * h - 0.5, i = Math.floor(x), j = Math.floor(y);
    return lerp(lerp(cell(i, j, k), cell(i + 1, j, k), x - i), lerp(cell(i, j + 1, k), cell(i + 1, j + 1, k), x - i), y - j);
  };
  const MID = 497;
  // Neck and shoulders leave the body below the rim of the shell. The head lifts back up.
  const sag = (x, y) => {
    const dy = Math.abs(y - MID), free = 1 - relief3(x, y, 2);
    const root = dy < 110 && x > 700 ? 1 - smoothstep(x, 850, 960) : x > 500 ? 1 - smoothstep(dy, 200, 400) : smoothstep(x, 20, 200);
    // The rim of the shell curls down over the skin beneath it.
    const rim = (1 - free) * (1 - smoothstep(relief3(x, y, 0) * 0.2, 0.004, 0.075));
    return -0.024 * free * root - 0.032 * rim;
  };
  const sheet = (channel, flip) => {
    const g = surface(150, 146, (u, v) => {
      const x = lerp(5, WIDTH - 5, u), y = lerp(5, height - 5, v);
      return [[(x - WIDTH / 2) / UNIT, sag(x, y) + relief3(x, y, channel) * (flip ? -0.2 : 0.2), (y - MID) / UNIT], [x / WIDTH, 1 - y / height]];
    });
    if (flip) {
      const index = g.index.array;
      for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
      g.computeVertexNormals();
    }
    return g;
  };
  const alphaMap = band(skin, 2, 3, false);
  const material = (index) => {
    const map = band(skin, index, 3, true);
    return new THREE.MeshStandardMaterial({ map, alphaMap, alphaTest: 0.5, alphaToCoverage: true, bumpMap: map, bumpScale: 0.0016, roughness: 0.74, metalness: 0, envMapIntensity: 0.5 });
  };
  const topMat = material(0), underMat = material(1);
  underMat.color.setRGB(1.12, 0.96, 0.9);
  const parts = [], sheets = [[sheet(0), topMat], [sheet(1, true), underMat]];
  // Limb vertices only: [index, pivot side, reach beyond the joint, chord offset, fore/hind]
  const limbs = [];
  const p = sheets[0][0].attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * UNIT + WIDTH / 2, dy = p.getZ(i) * UNIT;
    const free = 1 - smoothstep(relief3(x, dy + MID, 2), 0.05, 0.9);
    const fore = x > 590 && x < 880 && Math.abs(dy) > 150, hind = x < 200 && Math.abs(dy) > 75;
    if (!free || !(fore || hind)) continue;
    const reach = fore ? Math.max(0, Math.abs(dy) - 165) : Math.max(0, 165 - x);
    limbs.push([i, Math.sign(dy), (reach / UNIT) * free, (x - 720) / UNIT, fore]);
  }
  for (const side of [-1, 1]) {
    const eye = eyeball(12 / UNIT, side);
    const y = 553 + side * 35;
    eye.position.set((958 - WIDTH / 2) / UNIT, sag(958, y) + relief3(958, y, 0) * 0.2 - 0.002, (y - MID) / UNIT);
    parts.push(eye);
  }
  return { photo: true, turtle: true, topMat, underMat, sheets, limbs, parts };
}

export function mountPhotoAnimal(actor, template, enhance) {
  const group = new THREE.Group();
  group.scale.setScalar(actor.length);
  actor.wrapper.add(group);
  for (const part of template.parts) group.add(part.clone());
  if (template.turtle) mountTurtle(actor, template, enhance, group);
  else mountFish(actor, template, enhance, group);
  actor.ready = true;
}

function mountFish(actor, { spec, bodyMat, finMat, pecMat, eyeMat, fan, tailRoot, pecs }, enhance, group) {
  const [rate, amp] = spec.tail;
  const swim = {
    phase: actor.phase, freq: rate * (0.94 + 0.1 * actor.speed), amp, wave: 4.6,
    maxX: 0.5, spanX: 1, halfY: 0.25,
  };
  const body = bodyMat.clone(), fin = finMat.clone(), pec = pecMat.clone();
  const eye = eyeMat.clone(), web = fan?.material.clone();
  // The gill covers lift and settle as it breathes.
  const breathe = spec.gill && ((shader) => {
    shader.vertexShader = "attribute float aGill;\n" + shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\ntransformed.z += aGill * 0.0065 * (0.5 + 0.5 * sin(uBioTime * 2.3 + 0.4 * sin(uBioTime * 0.7)));");
  });
  const shade = [0, 1].map(() => new THREE.Vector4());
  if (spec.pairs) for (const [i, p] of pecs.filter((q) => q.userData.pectoral > 0).entries()) shade[i].set(p.position.x, p.position.y, spec.pairs[i][4], 0.19 * p.scale.x);
  else if (!spec.wings) shade[0].set(pecs[0].position.x, pecs[0].position.y, -2.95, (spec.pec[2] / UNIT) * 0.9);
  const wet = spec.wings ? null : (shader) => { breathe?.(shader); wetSkin(shader, shade); };
  enhance(body, { key: breathe ? "photo-skin-gill" : "photo-skin", patch: wet, swim, scaleStrength: spec.wings ? 0.045 : 0, scaleFreq: 54,
    scales: spec.wings ? null : { depth: spec.rows > 36 ? 0.26 : lerp(0.3, 0.48, smoothstep(spec.rows || 24, 9, 24)), glint: spec.sheen ?? 1 },
    causticStrength: 0.2, grimeStrength: 0 });
  enhance(eye, { key: "photo-eye", causticStrength: 0, grimeStrength: 0 });
  enhance(fin, { key: spec.wings ? "photo-fin-stiff" : "photo-fin", patch: (shader) => { if (!spec.wings) finRays(shader, 0.4); glowThrough(shader, tailRoot); }, swim: { ...swim, finWave: spec.undulate || 0.005 }, causticStrength: 0.12, grimeStrength: 0 });
  enhance(pec, { key: spec.wings ? "photo-pec-stiff" : "photo-pec", patch: (shader) => { if (!spec.wings) finRays(shader, 0.5); glowThrough(shader); }, causticStrength: 0.08, grimeStrength: 0 });
  if (web) enhance(web, { key: "photo-fan", causticStrength: 0.1, grimeStrength: 0, patch(shader) {
    finRays(shader, 0.5);
    glowThrough(shader);
    // The membrane trails behind the rays that drive it.
    shader.uniforms.uRow = { value: rate * 1.35 };
    shader.vertexShader = "uniform float uRow;\n" + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      float outward = length(position.xy) / 0.22;
      transformed.z += 0.02 * outward * outward * sin(uBioTime * uRow - 1.9 * outward + position.y * 14.0) + 0.0016 * outward * sin(position.x * 190.0 - position.y * 120.0);`);
  } });
  for (const child of group.children) {
    if (child.material === bodyMat) child.material = body;
    if (child.material === finMat) child.material = fin;
    if (child.material === eyeMat) child.material = eye;
  }
  const paddles = pecs.map((p) => {
    const m = p.clone();
    m.material = p.userData.fan ? web : pec;
    group.add(m);
    return m;
  });
  const row = rate * 1.35;
  actor.animate = (t) => {
    // Sharks glide on theirs, trimming a little as they go.
    if (spec.wings) {
      for (const p of paddles) p.rotation.x = p.userData.pectoral * 0.07 * Math.sin(t * 0.7 + p.userData.pectoral * 0.3);
      return;
    }
    for (const p of paddles) {
      const side = p.userData.pectoral;
      if (p.userData.fan) {
        const beat = t * row * (p.userData.stroke < 1 ? 0.5 : 1) + side * 0.35;
        p.rotation.y = side * (p.userData.out + p.userData.stroke * (0.2 * Math.sin(beat + 0.3 * Math.sin(1.7 * t)) + 0.09 * Math.sin(t * 0.8)));
        p.rotation.x = side * 0.16 * Math.cos(beat);
        continue;
      }
      p.rotation.y = side * (0.42 + 0.32 * Math.sin(t * row + 0.3 * Math.sin(1.7 * t) + side * 0.2));
      p.rotation.x = side * 0.12 * Math.cos(t * row);
    }
  };
}

function mountTurtle(actor, { topMat, underMat, sheets, limbs }, enhance, group) {
  const moving = sheets.map(([geometry, base], i) => {
    const material = base.clone();
    enhance(material, { key: "photo-turtle", causticStrength: i ? 0 : 0.34, grimeStrength: 0 });
    const g = geometry.clone();
    group.add(new THREE.Mesh(g, material));
    return [g.attributes.position, geometry.attributes.position];
  });
  actor.animate = (t) => {
    // Long power stroke, quicker recovery, with the blade feathering a quarter beat behind.
    const phase = t * 1.35, feather = Math.cos(phase);
    const stroke = (lag) => Math.sin(phase - lag + 0.35 * Math.sin(phase - lag));
    const paddle = Math.sin(phase * 0.5);
    for (const [out, rest] of moving) {
      for (const [i, side, reach, chord, fore] of limbs) {
        const x = rest.getX(i), y = rest.getY(i), z = rest.getZ(i);
        if (fore) {
          const bend = (0.02 + 0.56 * stroke(reach * 3.2)) * (0.7 + reach);
          out.setXYZ(i, x - reach * (0.28 + 0.2 * feather),
            y + Math.sin(bend) * reach + chord * feather * Math.min(1, reach * 5) * 0.4,
            z - side * (1 - Math.cos(bend)) * reach);
        } else out.setXYZ(i, x, y + reach * 0.35 * paddle * side - reach * 0.15, z);
      }
      out.needsUpdate = true;
    }
  };
}
