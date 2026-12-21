"""Nezávislé prepočty a kombinatorické kontroly vybraných úloh (Python 3)."""
from pathlib import Path
from fractions import Fraction as F
from itertools import permutations
import json
qs={q['id']:q for f in (Path(__file__).parent/'data').glob('*.json') for q in json.loads(f.read_text())['questions']}
passed=[]
def ck(id,condition,expected):
    q=qs['v2-'+id]
    assert condition and expected in q['answers'][q['correct']],(id,expected,q['answers'][q['correct']])
    passed.append(id)
ck('01-B01',12*25==300,'300')
ck('01-B02',round(1920*1080/10**6,2)==2.07,'2,07 MP')
ck('01-B05',F(24,48)==F(1,2),'50 %')
ck('01-B06',F(3840*2160,1920*1080)==4,'Štyrikrát')
ck('01-C01',F(3840*2160*25,1920*1080*50)==2,'dvakrát')
ck('01-C02',F(8*50,25)==16,'16 sekúnd')
ck('01-C03',(2048-3840*1080//2160)//2==64,'64 px')
ck('01-C05',6*720>3840 and 3840//6<720,'Žiadne rozlíšenie')
ck('02-A05',16*3==48,'48')
ck('02-B02',24//4==6,'6 snímok')
ck('02-B07',6*60//2==180 and 180//30==6,'180 snímok')
ck('02-C01',16*3==24*2==48 and 24>16,'48 zábleskov/s')
ck('02-C02',1000//50==20 and 1000//25==40,'20 ms. 25p: 40 ms.')
ck('02-C03',round(float((1-F(1000,1001))*100),1)==0.1,'0,1 %')
ck('02-C05',25*4==100 and F(8,4)==2,'100 fps; 2 s.')
ck('03-B01',1080*3==3240,'3240 × 1080')
ck('03-B02',1080*16//9==1920,'1920 px')
ck('03-B03',F(16,9)/F(1440,1080)==F(4,3),'1,33')
ck('03-B04',F(720,480)*F(8,9)==F(4,3),'4 : 3')
ck('03-B07',1200*2==2400,'2400 × 1000')
ck('03-C01',(1080-1920//3)//2==220 and 1080*3==3240,'220 px')
ck('03-C02',576*F(4,3)==768 and 576*F(16,9)==1024 and round(768/720,2)==1.07 and round(1024/720,2)==1.42,'PAR ≈ 1,42')
ck('03-C03',(3840-2160*4//5)//2==1056 and F(1350,2160)==F(5,8),'1056 px')
ck('03-C04',1440*1080-1920*800==19200,'19 200')
ck('03-C05',(1080-1920//2)//2==60,'60 riadkov')
ck('04-B04',90*8/144==5,'5 Mbps')
ck('04-B05',6.4*150/8==120,'120 MB')
ck('04-C01',5.7<=72*8/96-.256<5.8,'5,7 Mbps')
deps={'I0':set(),'B1':{'I0','P3'},'B2':{'I0','P3'},'P3':{'I0'},'B4':{'P3','P6'},'B5':{'P3','P6'},'P6':{'P3'},'I7':set(),'P8':{'I7'}}
bad={'P3'}
while True:
    nxt=bad|{s for s,r in deps.items() if r&bad}
    if nxt==bad:break
    bad=nxt
ck('04-C02',bad-{'P3'}=={'B1','B2','B4','B5','P6'},'B1, B2, B4, B5 a P6')
size=(600+3*100+8*25)*24*60/12/1000
ck('04-C03',size==132 and size*8/60==17.6,'17,6 Mbps; 132 MB')
ck('04-C04',((120-3)*8-.2*120-40*12)/80==5.4,'5,4 Mbps')
ck('04-C05',(7.5+.192)*120/8+3<=120<(12+.192)*120/8+3,'720p / 60 fps / 7,5')
ck('05-C05',7.8<=(380-2)*8/360-3*.192<7.9,'7,8 Mbps')
ck('06-B04',1920//2==960,'960 × 1080')
ck('06-B06',8*F(3,2)==12,'12 bitov')
ck('06-C01',2**(3*10-3*8)==64 and F(30,24)-1==F(1,4),'64-krát viac kombinácií; o 25 %')
ck('06-C02',8*2==16 and F(3,2)*10==15,'16 bitov/pixel')
a=1920*1080*25*60*20/8/1e9;b=1920*1080*25*60*15/8/1e9
ck('06-C03',a==7.776 and b==5.832 and round(a-b,3)==1.944,'úspora 1,944 GB')
def ycc(r,g,b):return tuple(round(x) for x in (.299*r+.587*g+.114*b,-.1687*r-.3313*g+.5*b+128,.5*r-.4187*g-.0813*b+128))
ck('06-B07',ycc(100,100,100)==(100,128,128),'Y = 100, Cb = 128, Cr = 128')
a,b=ycc(200,0,0),ycc(0,0,200)
ck('06-C05',(a[0],b[0],(a[1]+b[1])//2,(a[2]+b[2])//2)==(60,23,161,170),'Y1 = 60, Y2 = 23; spoločné Cb = 161, Cr = 170')
ck('07-C05',2**10//2**8==4,'4-násobok')
ck('08-C03', [x for x in permutations('ABCDE',3) if x[0]=='A' and x[1]=='C' and x[2]=='D']==[('A','C','D')],'A → C → D')
availability={'A':{0,1},'B':{1,2},'C':{0,2},'D':{3}}
sol=[x for x in permutations('ABCD') if all(i in availability[s] for i,s in enumerate(x)) and x.index('C')<x.index('B')]
ck('08-C04',sol==[('C','A','B','D')],'9.00 – C; 11.00 – A; 14.00 – B; 17.00 – D.')
ck('10-C02',12-10.5==1.5 and 21.25-20==1.25,'I. J-Cut, 1,5 s; II. L-Cut, 1,25 s.')
ck('11-B03',6*2.5==15,'15 s')
ck('11-C02',[int(x*24) for x in [3,2.5,2,1.5]]==[72,60,48,36] and sum([3,2.5,2,1.5])==9,'72 – 60 – 48 – 36')
ck('12-A17',2**8==256 and 2**10==1024,'256 na 1 024')
ck('12-B04',sum(['RGGB'.count('G')]*4)==8 and 'RGGB'.count('R')*4==4,'G = 8, R = 4, B = 4')
ck('12-B07',[round(x) for x in [1.2,2.7,3.1]]==[1,3,3],'1 V; 3 V; 3 V')
ck('12-C02',2_000*1_000*10==20_000_000 and 3*20_000_000==60_000_000,'20 Mbit; II. 60 Mbit')
ck('12-C03',[format(round(x),'03b') for x in [.3,2.6,4.2,6.8]]==['000','011','100','111'],'000 – 011 – 100 – 111')
ck('12-C04',(2880-1080*2.4)/2==144,'144 px')
print('PASS:',len(passed),'číselných a kombinatorických kontrol.')
