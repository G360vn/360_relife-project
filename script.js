
const IMG={"bacho": "images/bacho.jpg", "cd0": "images/cd0.jpg", "cd1": "images/cd1.jpg", "cd2": "images/cd2.jpg", "end": "images/end.jpg", "g0": "https://commons.wikimedia.org/wiki/Special:FilePath/Center%20Garden%20-%20Phan%20Thi%E1%BA%BFt%201967-68%20-%20Photo%20by%20Harold%20Biggs%20%289946537646%29.jpg", "g1": "https://commons.wikimedia.org/wiki/Special:FilePath/Ho-chi-Minh%20and%20Vietnam%20Women%20Union%27s%20cadres%20at%20Vietbac%20in%20Feb%201949.jpg", "g10": "https://commons.wikimedia.org/wiki/Special:FilePath/President%20Ho%20Chi%20Minh%20at%20the%20H%C3%B9ng%20King%27s%20death%20anniversary%20ceremony%20in%20Hanoi%2C%201946.jpg", "g2": "https://commons.wikimedia.org/wiki/Special:FilePath/Members%20of%20Vietnamese%20Government%20at%20the%20Independent%20Holliday%20Celebration%20in%20Hanoi%201946.jpg", "g3": "https://commons.wikimedia.org/wiki/Special:FilePath/Ho-chi-Minh%20with%20children%20%289%29.jpg", "g4": "https://commons.wikimedia.org/wiki/Special:FilePath/C%E1%BB%A5%20Ng%C3%B4%20T%E1%BB%AD%20H%E1%BA%A1%20%C4%91%E1%BB%8Dc%20di%E1%BB%85n%20v%C4%83n%20trong%20cu%E1%BB%99c%20V%E1%BA%ADn%20%C4%91%E1%BB%99ng%20c%E1%BB%A9u%20%C4%91%C3%B3i%20H%C3%A0%20N%E1%BB%99i%20%C4%91%E1%BA%A7u%20n%C4%83m%201946.jpg", "g5": "https://commons.wikimedia.org/wiki/Special:FilePath/L%C3%A2m-th%E1%BB%9Di%20Li%C3%AAn-hi%E1%BB%87p%20Ch%C3%ADnh-ph%E1%BB%A7%20Vi%E1%BB%87t-nam%20D%C3%A2n-ch%E1%BB%A7%20C%E1%BB%99ng-h%C3%B2a%20ra%20m%E1%BA%AFt%20Qu%E1%BB%91c-h%E1%BB%99i%20ng%C3%A0y%2002%20th%C3%A1ng%2003%20n%C4%83m%201946.jpg", "g6": "https://commons.wikimedia.org/wiki/Special:FilePath/Vietnamese%20government%20delegation%20and%20British%2C%20American%2C%20Chinese%20delegation%20confering%20for%20the%20evacuation%20of%20Hanoian%20commons%20in%201947.jpg", "hd0": "images/hd0.jpg", "hd1": "images/hd1.jpg", "hd2": "images/hd2.jpg", "hd3": "images/hd3.jpg", "hero": "images/hero.jpg", "intro": "images/intro.jpg", "linh": "images/linh.jpg", "my": "images/my.jpg", "phap": "images/phap.jpg", "t0": "images/t0.jpg", "t1": "images/t1.jpg", "t2": "images/t2.jpg", "t3": "images/t3.jpg"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const press=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',x===b));
$('#menu').onclick=()=>$('nav').classList.toggle('open');
$$('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
addEventListener('scroll',()=>{let c='top';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<160)c=s.id});$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+c))},{passive:true});

const G=[['g0','Không gian miền quê Việt Nam','Tư liệu lịch sử'],['g1','Cán bộ Hội Liên hiệp Phụ nữ Việt Nam tại Việt Bắc, 1949','Tư liệu lịch sử'],['g10','Lễ giỗ Tổ Hùng Vương tại Hà Nội, 1946','Tư liệu lịch sử'],['g2','Lễ kỷ niệm Độc lập tại Hà Nội, 1946','Tư liệu lịch sử'],['g3','Chủ tịch Hồ Chí Minh với thiếu nhi','Tư liệu lịch sử'],['g4','Cuộc vận động cứu đói tại Hà Nội, 1946','Tư liệu lịch sử'],['g5','Quốc hội Việt Nam Dân chủ Cộng hòa, 1946','Tư liệu lịch sử'],['g6','Sơ tán người dân Hà Nội, 1947','Tư liệu lịch sử']];
let shown=G,cur=0;
const drawG=f=>{shown=G.filter(g=>f==='Tất cả'||g[2]===f);$('#gal').innerHTML=shown.map((g,i)=>`<button data-i="${i}"><img src="${IMG[g[0]]}" alt=""><span>${g[1]}</span></button>`).join('')};
drawG('Tư liệu lịch sử');
const show=i=>{cur=(i+shown.length)%shown.length;$('#lbImg').src=IMG[shown[cur][0]];$('#lbImg').alt=$('#lbCap').textContent=shown[cur][1]};
$('#gal').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);$('#lb').showModal()}};
$('#prev').onclick=()=>show(cur-1);$('#next').onclick=()=>show(cur+1);$('#close').onclick=()=>$('#lb').close();
$('#lb').onkeydown=e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};

const Q=[['Chiến thắng Điện Biên Phủ diễn ra vào năm nào?',['1945','1954','1968','1975'],1],['Lời kêu gọi toàn quốc kháng chiến được phát đi ngày nào?',['2/9/1945','19/12/1946','7/5/1954','30/4/1975'],1],['Hiệp định Genève tạm chia đất nước tại vĩ tuyến nào?',['Vĩ tuyến 13','Vĩ tuyến 16','Vĩ tuyến 17','Vĩ tuyến 20'],2],['Hiệp định Paris được ký năm nào?',['1968','1972','1973','1975'],2],['Chiến dịch giải phóng Sài Gòn mang tên gì?',['Chiến dịch Tây Nguyên','Chiến dịch Hồ Chí Minh','Chiến dịch Biên giới','Chiến dịch Việt Bắc'],1]];
Q.push(['Đúng hay sai: Chiến dịch Biên giới 1950 giúp ta giành quyền chủ động trên chiến trường chính Bắc Bộ.',['Đúng','Sai'],0],
['Đúng hay sai: Hiệp định Paris được ký trước trận “Điện Biên Phủ trên không”.',['Đúng','Sai'],1],
['Đường Trường Sơn – Hồ Chí Minh được mở từ thời gian nào?',['Tháng 12/1946','Tháng 5/1954','Tháng 5/1959','Tháng 1/1968'],2],
['Sắp xếp nào đúng theo thứ tự thời gian?',['Biên giới → Việt Bắc → Điện Biên Phủ','Việt Bắc → Biên giới → Điện Biên Phủ','Điện Biên Phủ → Việt Bắc → Biên giới'],1],
['Sự kiện nào diễn ra vào dịp Tết năm 1968?',['Đồng khởi','Tổng tiến công và nổi dậy Mậu Thân','Chiến dịch Tây Nguyên','Hiệp định Genève'],1],
['“Không có gì quý hơn độc lập, tự do” là câu nói của ai?',['Võ Nguyên Giáp','Phạm Văn Đồng','Hồ Chí Minh','Trường Chinh'],2],
['Chiến thắng Ấp Bắc diễn ra vào năm nào?',['1960','1963','1968','1972'],1]);
const pick=()=>[...Q].sort(()=>Math.random()-.5).slice(0,5);
let n=0,score=0,set=pick();
function quiz(){const el=$('#quiz');if(n===set.length){el.innerHTML=`<h3>Bạn đúng ${score}/${set.length} câu</h3><p>${score===set.length?'Xuất sắc!':'Xem lại dòng thời gian rồi thử lần nữa nhé.'}</p><button class="btn">Chơi bộ câu hỏi mới</button>`;el.querySelector('button').onclick=()=>{n=score=0;set=pick();quiz()};return}
const [q,o,a]=set[n];el.innerHTML=`<b>Câu hỏi ${n+1}/${set.length}</b><h3>${q}</h3>${o.map(x=>`<button class="opt">${x}</button>`).join('')}<p><button class="btn" id="nx" hidden>Tiếp theo →</button></p>`;
const bs=[...el.querySelectorAll('.opt')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[a].classList.add('ok');bs[a].textContent+=' ✓';if(i===a)score++;else{b.classList.add('no');b.textContent+=' ✕'}$('#nx').hidden=false});$('#nx').onclick=()=>{n++;quiz()}}
quiz();
const M=[['Hiệp định Paris','1973'],['Chiến thắng Điện Biên Phủ','1954'],['Giải phóng miền Nam','1975'],['Toàn quốc kháng chiến','1946']];
$('#match').innerHTML=M.map((m,i)=>`<label>${m[0]}<select id="m${i}"><option value="">Năm</option><option>1946</option><option>1954</option><option>1973</option><option>1975</option></select></label>`).join('');
$('#check').onclick=()=>{const k=M.filter((m,i)=>$('#m'+i).value===m[1]).length;$('#res').textContent=k===4?'Chính xác cả 4 mốc!':`Đúng ${k}/4. Hãy thử lại.`};
$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='Thông tin hợp lệ. Đây là bản dùng thử nên đăng ký chưa được gửi đi.';};

// nền động trên canvas
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let still=calm;
const rnd=(a,b)=>a+Math.random()*(b-a);
const layers=$$('section[data-fx]').map(s=>{const c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');s.prepend(c);
const L={s,c,x:c.getContext('2d'),fx:s.dataset.fx.split(' '),on:false};
const n=k=>Array.from({length:k},()=>({u:Math.random(),v:Math.random(),r:rnd(.5,1),p:rnd(0,7)}));
L.embers=n(55);L.petals=n(22);L.leaves=n(26);L.birds=n(7);return L});
const size=()=>layers.forEach(L=>{L.w=L.c.width=L.s.clientWidth;L.h=L.c.height=L.s.clientHeight});
new ResizeObserver(size).observe(document.body);size();
const io=new IntersectionObserver(es=>es.forEach(e=>layers.find(L=>L.s===e.target).on=e.isIntersecting));layers.forEach(L=>io.observe(L.s));
const mod=(a,b)=>((a%b)+b)%b;
const draw={
embers(L,t){const x=L.x;L.embers.forEach(p=>{const y=mod(p.v*L.h-t*30*p.r,L.h),X=p.u*L.w+Math.sin(t+p.p)*18;x.globalAlpha=.35+.5*Math.abs(Math.sin(t*2+p.p));x.fillStyle=p.p>3?'#ffd27a':'#ff6a2a';x.shadowColor='#ff5a1a';x.shadowBlur=10;x.beginPath();x.arc(X,y,p.r*2.2,0,7);x.fill()});x.shadowBlur=0},
fall(L,t,list,cols,speed){const x=L.x;list.forEach((p,i)=>{const y=mod(p.v*L.h+t*speed*p.r,L.h),X=p.u*L.w+Math.sin(t*.8+p.p)*40;x.save();x.translate(X,y);x.rotate(t*p.r+p.p);x.scale(1,.35+.65*Math.abs(Math.sin(t+p.p)));x.globalAlpha=.55;x.fillStyle=cols[i%cols.length];x.beginPath();x.moveTo(-9*p.r,0);x.quadraticCurveTo(0,-9*p.r,11*p.r,0);x.quadraticCurveTo(0,9*p.r,-9*p.r,0);x.fill();x.restore()})},
petals(L,t){draw.fall(L,t,L.petals,['#b3201a','#d9534a','#c99a45'],34)},
leaves(L,t){draw.fall(L,t,L.leaves,['#7fb35a','#f1c675','#4f8a4a'],42)},
birds(L,t){const x=L.x;x.strokeStyle='#ffe3ad';x.lineWidth=2;x.globalAlpha=.75;L.birds.forEach(p=>{const X=mod(p.u*L.w+t*38*p.r,L.w+80)-40,y=40+p.v*Math.min(L.h*.35,220)+Math.sin(t+p.p)*10,f=Math.sin(t*6+p.p)*7*p.r,s=14*p.r;x.beginPath();x.moveTo(X-s,y-f);x.quadraticCurveTo(X-s/3,y-4,X,y+2);x.quadraticCurveTo(X+s/3,y-4,X+s,y-f);x.stroke()})},
drum(L,t){const x=L.x,R=Math.min(L.w*.42,380);x.save();x.translate(L.w*.88,Math.min(L.h*.3,420));x.strokeStyle=x.fillStyle='#f1c675';x.globalAlpha=.13;x.lineWidth=1.5;
[.18,.34,.5,.54,.72,.76,.96,1].forEach(k=>{x.beginPath();x.arc(0,0,R*k,0,7);x.stroke()});
x.save();x.rotate(t*.06);x.beginPath();for(let i=0;i<28;i++){const a=i*Math.PI/14,r=R*(i%2?.08:.33);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();for(let i=0;i<72;i++){x.rotate(Math.PI/36);x.strokeRect(R*.55,-3,R*.15,6)}x.restore();
x.rotate(-t*.045);for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.beginPath();x.moveTo(R*.78,0);x.lineTo(R*.94,-R*.07);x.lineTo(R*.86,0);x.lineTo(R*.94,R*.025);x.fill()}x.restore()}};
let clock=3,last=0;
function frame(now){const dt=Math.min((now-last)/1000,.05)||0;last=now;if(!still)clock+=dt;
layers.forEach(L=>{if(!L.on)return;L.x.clearRect(0,0,L.w,L.h);L.fx.forEach(f=>{L.x.globalAlpha=1;draw[f](L,clock)})});requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const setStill=v=>{still=v;document.documentElement.classList.toggle('still',v);$('#motion').textContent=v?'Bật chuyển động':'Tắt chuyển động';$('#motion').setAttribute('aria-pressed',v)};
$('#motion').onclick=()=>setStill(!still);setStill(calm);
// đếm số khi cuộn tới
const count=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);if(still)return;const el=e.target,end=+el.dataset.n,t0=performance.now();const step=t=>{const k=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*k).toLocaleString('vi-VN');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$('[data-n]').forEach(e=>count.observe(e));

/* ===== SA BÀN HAI CUỘC KHÁNG CHIẾN ===== */
const OUT=[[108.05,21.55],[107.4,21.25],[107.1,20.95],[106.75,20.75],[106.6,20.35],[106.1,19.95],[105.9,19.6],[105.8,19.2],[105.65,18.9],[105.9,18.5],[106.45,18.05],[106.5,17.7],[106.8,17.35],[107.1,17.05],[107.6,16.65],[108.2,16.1],[108.4,15.85],[108.7,15.45],[108.9,15.1],[109.05,14.6],[109.25,13.9],[109.3,13.35],[109.45,12.9],[109.25,12.65],[109.2,12.2],[109.2,11.75],[108.95,11.35],[108.4,11.0],[108.0,10.9],[107.5,10.55],[107.1,10.4],[106.8,10.45],[106.75,10.15],[106.8,9.9],[106.55,9.55],[106.2,9.35],[105.75,9.2],[105.4,8.95],[105.1,8.65],[104.75,8.6],[104.85,8.95],[104.85,9.4],[104.8,9.85],[105.1,9.95],[104.75,10.2],[104.45,10.4],[104.9,10.55],[105.1,10.95],[105.4,10.95],[105.85,10.85],[106.2,10.8],[106.2,11.05],[105.85,11.3],[105.85,11.65],[106.4,11.7],[106.45,11.95],[106.75,11.95],[107.2,12.3],[107.55,12.35],[107.5,12.75],[107.65,13.4],[107.45,14.0],[107.5,14.7],[107.45,15.05],[107.65,15.25],[107.15,15.5],[107.4,15.9],[107.25,16.1],[106.9,16.3],[106.7,16.45],[106.55,16.65],[106.55,16.95],[106.25,17.25],[105.95,17.45],[105.75,17.75],[105.5,18.15],[105.15,18.4],[105.1,18.7],[104.55,18.95],[103.9,19.3],[104.1,19.5],[104.0,19.7],[104.45,19.65],[104.95,20.0],[104.65,20.2],[104.4,20.45],[104.6,20.65],[104.15,20.95],[103.7,20.75],[103.45,20.8],[103.15,20.85],[102.95,21.25],[102.85,21.75],[102.65,21.7],[102.15,22.4],[102.45,22.75],[103.0,22.45],[103.35,22.75],[103.55,22.6],[103.95,22.5],[104.35,22.8],[104.7,22.8],[104.9,23.15],[105.3,23.38],[105.6,23.05],[105.9,22.95],[106.2,22.98],[106.55,22.9],[106.8,22.75],[106.65,22.55],[106.55,22.35],[106.7,21.98],[107.0,21.95],[107.35,21.6],[107.75,21.65]];
const px=lo=>(lo-101.6)*44+30, py=la=>(23.6-la)*46+14;
const WARS=[
{id:'p',title:'Sa bàn kháng chiến chống Pháp (1946 – 1954)',spots:[
{n:'Điện Biên Phủ',at:[103.02,21.39],to:[-8,62],y:'13/3 – 7/5/1954',q:'Ai là Tư lệnh kiêm Bí thư Đảng ủy Chiến dịch Điện Biên Phủ?',o:['Đại tướng Võ Nguyên Giáp','Đại tướng Nguyễn Chí Thanh','Đại tướng Văn Tiến Dũng','Trung tướng Nguyễn Bình'],a:0,e:'Đại tướng Võ Nguyên Giáp chỉ huy chiến dịch, toàn thắng ngày 7/5/1954 sau 56 ngày đêm.'},
{n:'Việt Bắc',at:[105.35,21.95],to:[-62,-46],y:'Thu – Đông 1947',q:'Mục tiêu chính của quân Pháp khi tiến công lên Việt Bắc năm 1947 là gì?',o:['Chiếm các mỏ than vùng Đông Bắc','Tiêu diệt cơ quan đầu não kháng chiến và bộ đội chủ lực','Mở đường rút quân sang Lào','Chiếm vựa lúa đồng bằng Nam Bộ'],a:1,e:'Pháp muốn đánh nhanh thắng nhanh nhưng thất bại; cơ quan đầu não kháng chiến được bảo vệ an toàn.'},
{n:'Đông Khê',at:[106.43,22.43],to:[62,12],y:'Tháng 9/1950',q:'Trận Đông Khê là trận mở màn của chiến dịch nào?',o:['Chiến dịch Hòa Bình','Chiến dịch Tây Bắc','Chiến dịch Biên giới Thu – Đông','Chiến dịch Thượng Lào'],a:2,e:'Mất Đông Khê, tuyến phòng thủ đường số 4 của Pháp bị cắt đôi; ta khai thông biên giới Việt – Trung.'},
{n:'Hà Nội',at:[105.85,21.03],to:[56,54],y:'19/12/1946 – 2/1947',q:'Sau ngày toàn quốc kháng chiến, quân dân Hà Nội đã giam chân địch trong thành phố khoảng bao lâu?',o:['12 ngày đêm','30 ngày đêm','60 ngày đêm','81 ngày đêm'],a:2,e:'Khoảng 60 ngày đêm chiến đấu “Quyết tử để Tổ quốc quyết sinh”, tạo thời gian cho cả nước chuẩn bị kháng chiến lâu dài.'},
{n:'Đắk Pơ',at:[108.6,13.96],to:[-70,22],y:'24/6/1954',q:'Chiến thắng Đắk Pơ trên đường 19 đã đánh bại lực lượng nào của Pháp?',o:['Binh đoàn cơ động số 100','Hạm đội Viễn Đông','Tập đoàn cứ điểm Nà Sản','Không đoàn tại sân bay Cát Bi'],a:0,e:'Binh đoàn cơ động 100 (GM 100) bị đánh thiệt hại nặng, một chiến thắng lớn ở chiến trường Liên khu 5.'}]},
{id:'m',title:'Sa bàn kháng chiến chống Mỹ (1954 – 1975)',spots:[
{n:'Hà Nội',at:[105.85,21.03],to:[58,24],y:'18 – 29/12/1972',q:'Trận “Điện Biên Phủ trên không” chống cuộc tập kích bằng B-52 kéo dài bao lâu?',o:['7 ngày đêm','12 ngày đêm','56 ngày đêm','81 ngày đêm'],a:1,e:'12 ngày đêm cuối năm 1972; thắng lợi này góp phần buộc Mỹ ký Hiệp định Paris ngày 27/1/1973.'},
{n:'Thành cổ Quảng Trị',at:[107.19,16.75],to:[-8,-70],y:'Mùa hè 1972',q:'Quân giải phóng đã chiến đấu bảo vệ Thành cổ Quảng Trị trong bao nhiêu ngày đêm?',o:['30','55','81','100'],a:2,e:'81 ngày đêm khốc liệt, từ cuối tháng 6 đến giữa tháng 9/1972.'},
{n:'Buôn Ma Thuột',at:[108.05,12.68],to:[-68,-18],y:'10/3/1975',q:'Trận Buôn Ma Thuột là trận then chốt mở màn cho chiến dịch nào?',o:['Chiến dịch Huế – Đà Nẵng','Chiến dịch Tây Nguyên','Chiến dịch Đường 9 – Nam Lào','Chiến dịch Hồ Chí Minh'],a:1,e:'Đòn đánh bất ngờ vào Buôn Ma Thuột mở đầu Chiến dịch Tây Nguyên và cuộc Tổng tiến công mùa Xuân 1975.'},
{n:'Sài Gòn',at:[106.7,10.78],to:[62,10],y:'26 – 30/4/1975',q:'Phương châm tác chiến nổi tiếng của Chiến dịch Hồ Chí Minh là gì?',o:['“Đánh chắc, tiến chắc”','“Vườn không nhà trống”','“Thần tốc, táo bạo, bất ngờ, chắc thắng”','“Vây, lấn, tấn, diệt”'],a:2,e:'Trưa 30/4/1975, cờ giải phóng tung bay trên Dinh Độc Lập, miền Nam hoàn toàn giải phóng.'},
{n:'Bến Tre',at:[106.45,10.1],to:[-86,26],y:'17/1/1960',q:'Phong trào Đồng khởi ở Bến Tre gắn liền với tên tuổi nữ lãnh đạo nào?',o:['Võ Thị Sáu','Nguyễn Thị Minh Khai','Nguyễn Thị Định','Út Tịch'],a:2,e:'Bà Nguyễn Thị Định là một trong những người lãnh đạo Đồng khởi; “Đội quân tóc dài” ra đời từ phong trào này.'}]}];
const XY=p=>[px(p[0]),py(p[1])];
const smooth=(pts,close)=>{const P=pts.map(XY),n=P.length,g=i=>P[close?(i+n)%n:Math.max(0,Math.min(n-1,i))];let d=`M${g(0)[0].toFixed(1)} ${g(0)[1].toFixed(1)}`;
for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${(b[0]+(c[0]-a[0])/8).toFixed(1)} ${(b[1]+(c[1]-a[1])/8).toFixed(1)} ${(c[0]-(e[0]-b[0])/8).toFixed(1)} ${(c[1]-(e[1]-b[1])/8).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`}return d+(close?'Z':'')};
const land=smooth(OUT,true);
const NEI=smooth([[104.45,10.4],[105.3,11],[106.5,12],[107,15],[105,19],[105.5,21.5],[108.05,21.55],[108.6,21.9],[109.5,21.5],[109.8,20.3],[110.4,20.4],[110.6,21.3],[111.8,21.7],[113.5,22.2],[113.5,25],[99,25],[99,12.5],[100.9,12.7],[102.3,12.2],[103,11],[103.6,10.5]],true);
const HAINAN=smooth([[108.65,19.1],[109.3,19.9],[110.5,20.05],[111,19.7],[110.4,18.7],[109.6,18.2],[108.7,18.5]],true);
const RIVERS=[[[103.95,22.5],[104.5,22],[104.9,21.6],[105.4,21.3],[105.85,21.05],[106.2,20.65],[106.6,20.3]],[[102.3,22.4],[103,21.9],[103.8,21.4],[104.6,21.1],[105.35,20.8],[105.4,21.3]],[[105.15,10.95],[105.6,10.4],[106.1,10.3],[106.75,10.2]],[[105.05,10.9],[105.4,10.35],[105.8,10.05],[106.4,9.6]],[[103,18],[104.8,17.5],[105.6,15.6],[105.9,13.5],[104.9,11.6],[105.15,10.95]]];
const HILLS=[[102.9,22.1],[103.6,22],[103.3,21.6],[104,21.3],[104.6,22.3],[105.1,22.5],[105.9,22.5],[104.6,19.7],[105.2,19.2],[105.7,17.6],[106.2,17],[106.9,15.9],[107.6,15.4],[108.1,14.7],[107.9,13.4],[108.5,12.2],[108,11.7]];
const route=(pts,label,at,cls='')=>`<path class="route ${cls}" d="${smooth(pts)}"/>${label?`<text class="rlabel" x="${px(at[0])}" y="${py(at[1])}" text-anchor="middle">${label}</text>`:''}`;
const EXTRA={
p:route([[106.25,22.67],[106.43,22.43],[106.5,22.2],[106.76,21.85]],'Đường số 4',[107.5,21.55])+route([[109.2,13.78],[108.65,13.96],[108,13.98]],'Đường 19',[108.5,14.35]),
m:route([[105.7,19],[105.75,17.8],[106.4,17],[107.1,16.15],[107.6,15.2],[107.75,14],[107.7,13],[107.3,12.1],[106.65,11.4]],'Đường Trường Sơn',[103.9,16.1],'trail')+`<path class="p17" d="M${px(105.4)} ${py(17)}H${px(109.6)}"/><text class="rlabel" x="${px(109.9)}" y="${py(17.55)}" text-anchor="middle">Vĩ tuyến 17</text>`};
const isle=(lo,la,name)=>{const x=px(lo),y=py(la);return `<g class="isles">${[[0,0,5,3],[12,7,4,2],[-9,11,3,2],[8,-9,2.5,2],[16,18,3,1.5],[-14,-4,2,1.5]].map(d=>`<ellipse cx="${x+d[0]}" cy="${y+d[1]}" rx="${d[2]}" ry="${d[3]}"/>`).join('')}</g><text class="geo sea" x="${x}" y="${y+34}" text-anchor="middle">QĐ. ${name}</text><text class="geo sea" x="${x}" y="${y+48}" text-anchor="middle">(Việt Nam)</text>`};
const mapSVG=w=>{const k=w.id,u=k==='p';return `<svg class="sa" viewBox="0 0 520 740" role="group" aria-label="${w.title}">
<defs><radialGradient id="sea${k}" cx=".65" cy=".45" r=".85"><stop offset="0" stop-color="${u?'#35706c':'#256a7c'}"/><stop offset="1" stop-color="${u?'#0f2b30':'#08222e'}"/></radialGradient>
<linearGradient id="vn${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3b4"/><stop offset=".55" stop-color="#dfbd7c"/><stop offset="1" stop-color="#c29354"/></linearGradient>
<pattern id="wave${k}" width="46" height="26" patternUnits="userSpaceOnUse"><path d="M4 14q6-6 12 0t12 0" fill="none" stroke="#cfeee6" stroke-opacity=".16" stroke-width="1.2"/></pattern>
<clipPath id="frame${k}"><rect width="520" height="740" rx="14"/></clipPath><clipPath id="in${k}"><path d="${land}"/></clipPath></defs>
<g clip-path="url(#frame${k})"><rect width="520" height="740" fill="url(#sea${k})"/><rect width="520" height="740" fill="url(#wave${k})"/>
<path class="nei" d="${NEI}"/><path class="nei" d="${HAINAN}"/>
<path class="coast c2" d="${land}"/><path class="coast" d="${land}"/><path class="shadow" d="${land}" transform="translate(5 8)"/>
<path class="land" d="${land}" fill="url(#vn${k})"/>
<g clip-path="url(#in${k})">${HILLS.map(h=>{const [x,y]=XY(h);return `<path class="hill" d="M${x-11} ${y+6}L${x-3} ${y-7}L${x+2} ${y}L${x+6} ${y-4}L${x+13} ${y+6}"/>`}).join('')}</g>
${RIVERS.map(r=>`<path class="river" d="${smooth(r)}"/>`).join('')}
${EXTRA[k]}
<text class="geo" x="62" y="318" text-anchor="middle">LÀO</text><text class="geo" x="88" y="505" text-anchor="middle">CAMPUCHIA</text><text class="geo" x="300" y="25" text-anchor="middle">TRUNG QUỐC</text><text class="geo" x="38" y="470" text-anchor="middle">THÁI LAN</text>
<text class="geo sea" x="420" y="424" text-anchor="middle" style="font-size:19px;letter-spacing:.35em">BIỂN ĐÔNG</text>
${isle(111,17.1,'Hoàng Sa')}${isle(111,11,'Trường Sa')}
<g class="rose" transform="translate(466 105)"><circle r="31"/><circle r="22"/><path d="M0-40L7-7L40 0L7 7L0 40L-7 7L-40 0L-7-7Z"/><path class="n" d="M0-40L7-7H-7Z"/><text y="-45" text-anchor="middle">B</text></g>
<g transform="translate(312 660)"><rect class="cart" width="190" height="66" rx="8"/><text class="ct" x="95" y="27" text-anchor="middle">${u?'KHÁNG CHIẾN':'KHÁNG CHIẾN'}</text><text class="ct big" x="95" y="50" text-anchor="middle">${u?'CHỐNG PHÁP':'CHỐNG MỸ'}</text></g>
</g><rect class="edge" x="6" y="6" width="508" height="728" rx="10"/>
${w.spots.map((s,i)=>{const [x,y]=XY(s.at),X=x+s.to[0],Y=y+s.to[1],left=s.to[0]<0,below=s.n==='Điện Biên Phủ',tw=s.n.length*7.6+16,tx=below?X-tw/2:left?X-19-tw:X+19,ty=below?Y+19:Y-11;
return `<path class="lead" d="M${x} ${y}Q${(x+X)/2} ${(y+Y)/2-14} ${X} ${Y}"/><circle class="dot" cx="${x}" cy="${y}" r="4.5"/><g class="spot" data-w="${k}" data-i="${i}" tabindex="0" role="button" aria-label="${s.n}: mở câu hỏi"><circle class="ring" cx="${X}" cy="${Y}" r="15"/><circle class="badge" cx="${X}" cy="${Y}" r="15"/><path class="star" d="M${X} ${Y-31}l2.6 7h7.4l-6 4.5 2.3 7.2-6.3-4.4-6.3 4.4 2.3-7.2-6-4.5h7.4z"/><text class="num" x="${X}" y="${Y+4.5}">${i+1}</text><rect class="tag" x="${tx}" y="${ty}" width="${tw}" height="22" rx="11"/><text class="name" x="${tx+tw/2}" y="${ty+15.5}" text-anchor="middle">${s.n}</text></g>`}).join('')}
</svg><p class="legend">${u?'<span class="k route"></span>Tuyến đường chiến sự':'<span class="k trail"></span>Đường Trường Sơn (giản lược) <span class="k p17"></span>Giới tuyến tạm thời'} <span class="k river"></span>Sông</p>`};
const done={p:{},m:{}};
$('#wars').innerHTML=WARS.map(w=>`<article class="war ${w.id==='m'?'us':''}" id="war-${w.id}"><h3>${w.title}</h3><div class="score" aria-live="polite"></div>
${mapSVG(w)}<div class="places">${w.spots.map((s,i)=>`<button data-w="${w.id}" data-i="${i}">${i+1}. ${s.n}</button>`).join('')}</div>
<p class="center"><button class="btn ghost reset" data-w="${w.id}">Làm lại bản đồ này</button></p></article>`).join('');
const paint=id=>{const w=WARS.find(w=>w.id===id),d=done[id],k=Object.keys(d).length,r=Object.values(d).filter(Boolean).length;
$$(`#war-${id} [data-i]`).forEach(el=>{el.classList.remove('ok','no');if(el.dataset.i in d)el.classList.add(d[el.dataset.i]?'ok':'no')});
$(`#war-${id} .score`).textContent=k===w.spots.length?`Hoàn thành! Đúng ${r}/${k} ${r===k?'★ Bạn đã giải phóng toàn bộ sa bàn':''}`:`Đã trả lời ${k}/${w.spots.length} · Đúng ${r}. Chạm vào một địa danh.`};
function ask(id,i){const w=WARS.find(w=>w.id===id),s=w.spots[i],el=$('#qdIn'),d=done[id];
el.innerHTML=`<span class="tag">Địa danh ${i+1}/${w.spots.length} · ${s.n} · ${s.y}</span><h3>${s.q}</h3>${s.o.map(o=>`<button class="opt">${o}</button>`).join('')}<p class="why" aria-live="polite"></p><div class="row"><button class="btn ghost" id="qx">Về bản đồ</button><button class="btn" id="qn" hidden>Địa danh tiếp theo →</button></div>`;
const bs=[...el.querySelectorAll('.opt')];
const reveal=pick=>{bs.forEach(x=>x.disabled=true);bs[s.a].classList.add('ok');bs[s.a].textContent+=' ✓';if(pick!==null&&pick!==s.a){bs[pick].classList.add('no');bs[pick].textContent+=' ✕'}el.querySelector('.why').textContent=(pick===null?'Bạn đã trả lời câu này. ':d[i]?'Chính xác! ':'Chưa đúng. ')+s.e;
const nx=w.spots.findIndex((_,j)=>!(j in d));if(nx>=0){$('#qn').hidden=false;$('#qn').onclick=()=>ask(id,nx)}};
bs.forEach((b,j)=>b.onclick=()=>{d[i]=j===s.a;reveal(j);paint(id)});
$('#qx').onclick=()=>$('#qd').close();if(i in d)reveal(null);if(!$('#qd').open)$('#qd').showModal()}
$('#wars').onclick=e=>{const r=e.target.closest('.reset');if(r){done[r.dataset.w]={};paint(r.dataset.w);return}const t=e.target.closest('[data-i]');if(t)ask(t.dataset.w,+t.dataset.i)};
$('#wars').onkeydown=e=>{const t=e.target.closest('.spot');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();ask(t.dataset.w,+t.dataset.i)}};
paint('p');paint('m');

/* ===== HIỆU ỨNG CUỘN ===== */
const kq=$('#khaiquat');
const film=$('#film'),track=$('#track'),hero=$('#top'),camp=$('#chiendich');
function layout(){const H=innerHeight;
[hero,camp].forEach(s=>s.style.top=Math.min(64,H-s.offsetHeight)+'px');
film.style.height=still?'auto':(Math.max(0,track.scrollWidth-document.documentElement.clientWidth)+H)+'px';scrollFx()}
function scrollFx(){const H=innerHeight,y=scrollY,max=document.documentElement.scrollHeight-H,p=max>0?Math.min(y/max,1):0;
$('#yearbar').style.transform=`scaleX(${p})`;
const r=film.getBoundingClientRect(),span=film.offsetHeight-H,k=span>0?Math.min(Math.max((64-r.top)/(span+64),0),1):0;
track.style.transform=still?'':`translateX(${-k*Math.max(0,track.scrollWidth-document.documentElement.clientWidth)}px)`;
$('#yearnow').textContent=Math.round(1946+p*29);
if(!still&&y<H*1.5){$('.hero>.art').style.translate=`0 ${y*.35}px`;$('.hero>.w').style.translate=`0 ${y*.15}px`}else{$('.hero>.art').style.translate=$('.hero>.w').style.translate=''}
const fw=$('.frame-wrap'),b=kq.getBoundingClientRect();fw.style.translate=still||innerWidth<700?'':`0 ${Math.max(-30,Math.min(30,(b.top+b.height/2-H/2)*.08))}px`;
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;scrollFx()})}},{passive:true});
addEventListener('resize',layout);new ResizeObserver(()=>requestAnimationFrame(layout)).observe(document.body);
$('#motion').addEventListener('click',layout);
$$('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:still?'auto':'smooth'})}));
// trồi lên so le
const rvo=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;rvo.unobserve(e.target);const t=e.target,d=k++*110;setTimeout(()=>{t.classList.add('in');if(!t.matches('.trip img'))setTimeout(()=>t.classList.remove('rv','in'),900)},d)})},{threshold:.12});
const watchRv=list=>list.forEach(el=>{el.classList.add('rv');rvo.observe(el)});
watchRv($$('.camp,.step,.trip img,.stats>div,.war,.era,#gal button'));

/* ===== THẺ TÌNH NGUYỆN VIÊN ===== */
const card=()=>{$('#pName').textContent=$('#ten').value.trim()||'Tên của bạn';$('#pRole').textContent=$('#vaitro').value||'Chọn vai trò'};
$('#form').addEventListener('input',card);card();
const face=$('.pass .face');
face.onpointermove=e=>{if(still)return;const r=face.getBoundingClientRect();face.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`};
face.onpointerleave=()=>face.style.transform='';
layout();
/* ===== HÀNH TRÌNH 3D ===== */
(()=>{const box=(cls,w,h,c,faces,x,y,z,t)=>`<div class="box3 ${cls}" style="--w:${w}px;--h:${h}px;--c:${c};left:${x};top:${y};translate:0 0 ${z}px;--t:${t||14}s">${[0,1,2,3,4,5].map(i=>`<i>${i<4?faces[i%faces.length]:''}</i>`).join('')}</div>`;
const pic=(k,cap,style)=>`<figure class="pic" style="${style}"><img src="${IMG[k]}" alt="${cap}"><figcaption>${cap}</figcaption></figure>`;
const J=[
{short:'Truyền thông',icon:'📣',sky:'#2a0d24',glow:'#d9486f66',t:'Lan tỏa thông điệp',p:'Nhóm 360 lập website và fanpage để truyền tải thông điệp tái chế, mời người thân và cộng đồng cùng tham gia.',c:['🌐 Website','👍 Fanpage','♻ Thông điệp tái chế'],
v:`<div class="screen"><b>G360° ReLife</b><em>Tái chế hôm nay – Tri ân mãi mãi</em><div class="bar"></div><div class="bar" style="width:55%"></div><u>Cùng tham gia</u></div>${box('',70,70,'#b3201b',['📣'],'0%','230px',90,11)}${box('',58,58,'#14606a',['👍'],'82%','4px',60,9)}${box('',50,50,'#b07a1e',['✉️'],'74%','255px',120,13)}`},
{short:'Gom phế liệu',icon:'📦',sky:'#0e2418',glow:'#58b46a55',t:'Đi từng ngõ, gom từng chai',p:'Thu gom giấy vụn, vỏ lon, chai nhựa từ người thân, bạn bè và bà con trong hẻm.',c:['📄 Giấy vụn','🥫 Vỏ lon','🧴 Chai nhựa'],
v:pic('hd0','Trao túi phế liệu trước nhà','left:0;top:0;width:56%;transform:rotateY(18deg) translateZ(-40px)')+pic('hd1','Nhận phế liệu trong hẻm','right:0;top:42px;width:54%;transform:rotateY(-18deg) translateZ(20px)')+pic('hd2','Nhận túi chai lon quyên góp','left:18%;top:150px;width:58%;transform:translateZ(90px)')},
{short:'Phân loại & bán',icon:'⚖️',sky:'#0b1f2e',glow:'#3aa6c866',t:'Phân loại, cân đo, gây quỹ',p:'Phế liệu được phân loại, cân và bán. Tổng quỹ đóng góp đạt 1.050.000 đồng để mua nhu yếu phẩm.',c:['⚖️ Cân đo','💰 Quỹ 1.050.000đ'],
v:pic('hd3','Nhóm bạn trẻ cầm chai nhựa đã thu gom','left:16%;top:0;width:68%;transform:translateZ(-30px)')+box('sway',82,100,'#1769aa',['♻<br>NHỰA'],'6%','222px',60)+box('sway',82,100,'#b0791a',['♻<br>GIẤY'],'39%','230px',90)+box('sway',82,100,'#5d6770',['♻<br>KIM<br>LOẠI'],'72%','222px',60)},
{short:'Trao quà',icon:'🎁',sky:'#33130a',glow:'#ffb23a77',t:'Trao quà tận tay',p:'Ngày 18/10/2026, nhóm đi xe máy vượt phà Cát Lái, mang quà đến Trung tâm Điều dưỡng Thương binh & Người có công Long Đất.',c:['🛒 Nhu yếu phẩm 737.000đ','🏦 Quỹ lưu 313.000đ','❤ Lắng nghe & tri ân'],
v:box('gift',120,110,'#b3201b',[''],'10%','110px',20,16)+box('gift',160,150,'#8f1410',[''],'38%','65px',-40,22)+box('gift',90,85,'#14606a',[''],'70%','165px',80,12)+'<div class="route2"><span>🛵 TP.HCM</span><s></s><span>⛴ Phà Cát Lái</span><s></s><span>❤ Long Hải</span></div>'}];
const sec=$('#hanhtrinh'),stick=sec.querySelector('.jstick'),world=$('#world'),hud=$('#jsteps');
world.innerHTML=J.map((j,i)=>`<article class="station"><div class="jcard"><small>GIAI ĐOẠN ${i+1}/4</small><h3>${j.icon} ${j.t}</h3><p>${j.p}</p><div class="chips">${j.c.map(c=>`<span>${c}</span>`).join('')}</div></div><div class="jvis">${j.v}</div></article>`).join('');
hud.innerHTML=J.map((j,i)=>`<button data-j="${i}"><b>${i+1}</b>${j.short}</button>`).join('');
const st=[...world.children],GAP=1800;let cur=-1,pend=false,fit=1;
const clamp=v=>Math.max(0,Math.min(1,v));
function draw(){pend=false;
if(document.documentElement.classList.contains('still')){st.forEach(e=>e.removeAttribute('style'));cur=-1;return}
const span=sec.offsetHeight-stick.offsetHeight,k=clamp((64-sec.getBoundingClientRect().top)/span),raw=k*3,i0=Math.min(2,Math.floor(raw));let f=clamp((raw-i0-.22)/.56);f=f*f*(3-2*f);const s=i0+f;
const room=stick.clientHeight-72-146;fit=Math.min(1,room/(Math.max(...st.map(e=>e.offsetHeight))+24));
const b=sec.getBoundingClientRect();$('#yearnow').style.visibility=b.top<innerHeight/2&&b.bottom>innerHeight/2?'hidden':'';
st.forEach((e,i)=>{const d=s-i,o=d>0?clamp(1-d*2.6):clamp(1+d*.9);e.style.transform=`translate(-50%,-50%) translateZ(${d*GAP}px) translateX(${d<0?(i%2?1:-1)*-d*260:0}px) scale(${fit})`;e.style.setProperty('--o',o.toFixed(3));e.style.top=(72+room/2)+'px';e.style.visibility=o<.01?'hidden':'visible';e.style.zIndex=10-Math.round(Math.abs(d)*3)});
stick.style.setProperty('--road',(s*1400)+'px');$('#jfill').style.transform=`scaleX(${s/3})`;$('#jbike').style.left=(s/3*100)+'%';
const n=Math.round(s);if(n!==cur){cur=n;stick.style.setProperty('--sky',J[n].sky);stick.style.setProperty('--glow',J[n].glow);[...hud.children].forEach((b,i)=>i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}}
const req=()=>{if(!pend){pend=true;requestAnimationFrame(draw)}};
hud.onclick=e=>{const b=e.target.closest('button');if(!b)return;const top=sec.getBoundingClientRect().top+scrollY-64,span=sec.offsetHeight-stick.offsetHeight;scrollTo({top:top+span*(+b.dataset.j/3)+1,behavior:'smooth'})};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);$('#motion').addEventListener('click',()=>setTimeout(draw,60));req()})();

/* ===== SẢNH CỬA & HÀNH LANG HAI CUỘC KHÁNG CHIẾN ===== */
(()=>{
const fp=n=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+n+'?width=900';
const svg=b=>`<svg viewBox="0 0 290 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
const palm=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#10200f" stroke="#10200f"><path d="M0 70Q8 30 2 0" stroke-width="6" fill="none"/><path d="M2 0Q-25-20-48 2Q-22-6 2 0Q-18-34-38-30Q-10-24 2 0Q6-38 30-38Q10-22 2 0Q30-20 48-2Q24-8 2 0Z"/></g>`;
const A={
geneve:()=>{const line=py(17);return svg(`<rect width="290" height="200" fill="#12363c"/><g transform="translate(88 6) scale(.265)"><path d="${smooth(OUT,true)}" fill="#e6c88c" stroke="#7a3d16" stroke-width="5"/><path d="M60 ${line}H480" stroke="#fff" stroke-width="7" stroke-dasharray="14 10"/></g><text x="22" y="110" fill="#f1c675" font-size="13" font-weight="700">Vĩ tuyến 17</text><text x="262" y="180" fill="#f8ecd6" font-size="12" text-anchor="end">Genève · 1954</text>`)},
dongkhoi:()=>svg(`<rect width="290" height="200" fill="#8f1410"/><circle cx="145" cy="105" r="58" fill="#f1c675"/><path d="M0 145Q70 128 145 145T290 142V200H0Z" fill="#274a24"/>${palm(55,90,1)}${palm(232,82,1.1)}${palm(100,118,.6)}<path d="M0 172Q70 160 145 172T290 170" stroke="#9fe0d6" stroke-width="5" fill="none" opacity=".6"/><text x="145" y="192" fill="#f8ecd6" font-size="14" font-weight="700" text-anchor="middle">ĐỒNG KHỞI</text>`),
paris:()=>svg(`<rect width="290" height="200" fill="#12363c"/><g transform="rotate(-4 145 105)"><rect x="75" y="34" width="140" height="150" rx="4" fill="#f8ecd6"/><text x="145" y="60" font-size="12" font-weight="700" fill="#2e1a10" text-anchor="middle">HIỆP ĐỊNH PARIS</text>${[76,88,100,112,124].map(y=>`<path d="M92 ${y}H198" stroke="#2e1a1055" stroke-width="3"/>`).join('')}<path d="M95 155q12-18 18-2t16-6t14 8" stroke="#1d3f7a" stroke-width="2" fill="none"/><circle cx="180" cy="154" r="17" fill="#9c1512"/><text x="180" y="159" font-size="13" fill="#f1c675" text-anchor="middle">★</text></g>`),
back:()=>svg('<rect width="290" height="200" fill="#5a0b0a"/><text x="145" y="130" font-size="90" fill="#f1c675" text-anchor="middle">★</text>')};
const W={
p:{name:'Kháng chiến chống Pháp',years:'1946 – 1954',no:'I',cover:'phap',cls:'',blurb:'Chín năm trường kỳ, đỉnh cao là chiến thắng Điện Biên Phủ.',s:[
{d:'19/12/1946',t:'Toàn quốc kháng chiến',p:'Lời kêu gọi của Chủ tịch Hồ Chí Minh đưa cả nước vào cuộc kháng chiến.',img:IMG.g6,art:'back',cap:'Sơ tán người dân Hà Nội, 1947 · Wikimedia Commons',m:['Tiếng súng kháng chiến nổ ra tại Hà Nội đêm 19/12/1946.','Quân dân Thủ đô giam chân địch khoảng 60 ngày đêm, đến giữa tháng 2/1947 thì rút lui an toàn.','Đường lối kháng chiến: toàn dân, toàn diện, trường kỳ, tự lực cánh sinh.']},
{d:'Thu – Đông 1947',t:'Chiến dịch Việt Bắc',p:'Bẻ gãy cuộc tiến công lớn của Pháp vào căn cứ địa.',img:fp('Map_tonkin_autumn_1947.jpg'),map:1,art:'back',cap:'Bản đồ chiến sự Bắc Bộ, thu 1947 · Wikimedia Commons',m:['Ngày 7/10/1947, Pháp nhảy dù xuống Bắc Kạn và mở các mũi tiến công theo đường bộ, đường sông.','Quân ta phục kích, đánh mạnh trên đường số 4 và sông Lô.','Pháp phải rút lui; cơ quan đầu não kháng chiến được bảo vệ an toàn.']},
{d:'Thu – Đông 1950',t:'Chiến dịch Biên giới',p:'Khai thông biên giới, giành quyền chủ động trên chiến trường chính.',img:fp('First_Indochina_War_map_1950_de.svg'),map:1,art:'back',cap:'Bản đồ chiến tranh Đông Dương 1950 (chú thích tiếng Đức) · Wikimedia Commons',m:['Ngày 16/9/1950, quân ta đánh Đông Khê, mở màn chiến dịch.','Hai binh đoàn Pháp trên đường số 4 bị tiêu diệt.','Tuyến biên giới Việt – Trung được khai thông, căn cứ Việt Bắc mở rộng.']},
{d:'13/3 – 7/5/1954',t:'Chiến thắng Điện Biên Phủ',p:'56 ngày đêm “lừng lẫy năm châu, chấn động địa cầu”.',img:IMG.phap,art:'back',cap:'Cờ Quyết chiến Quyết thắng trên nóc hầm chỉ huy, 1954',m:['Đại tướng Võ Nguyên Giáp là Tư lệnh kiêm Bí thư Đảng ủy chiến dịch.','Phương châm “đánh chắc, tiến chắc”, chiến dịch diễn ra qua ba đợt tiến công.','Chiều 7/5/1954, tướng De Castries cùng bộ chỉ huy bị bắt, tập đoàn cứ điểm bị tiêu diệt.']},
{d:'21/7/1954',t:'Hiệp định Genève',p:'Hòa bình lập lại, đất nước tạm chia cắt tại vĩ tuyến 17.',art:'geneve',cap:'Hình minh họa tự vẽ, giản lược',m:['Các nước tham dự công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam.','Vĩ tuyến 17 là giới tuyến quân sự tạm thời, không phải biên giới quốc gia.','Tổng tuyển cử thống nhất dự kiến năm 1956 đã không được tổ chức.']}]},
m:{name:'Kháng chiến chống Mỹ',years:'1954 – 1975',no:'II',cover:'my',cls:'us',blurb:'Hơn hai mươi năm bền bỉ, kết thúc bằng Đại thắng mùa Xuân 1975.',s:[
{d:'5/1959',t:'Mở đường Trường Sơn',p:'Tuyến chi viện chiến lược từ hậu phương miền Bắc vào miền Nam.',img:IMG.cd1,crop:1,art:'back',cap:'Đường Trường Sơn',m:['Đoàn 559 được thành lập, gắn với ngày 19/5/1959.','Từ những lối mòn gùi thồ, tuyến đường phát triển thành mạng lưới đường cơ giới.','Bộ đội, thanh niên xung phong giữ đường thông suốt dưới bom đạn.']},
{d:'17/1/1960',t:'Đồng khởi Bến Tre',p:'Ngọn lửa nổi dậy lan rộng khắp miền Nam.',art:'dongkhoi',cap:'Hình minh họa tự vẽ',m:['Phong trào bùng nổ tại huyện Mỏ Cày, tỉnh Bến Tre.','Bà Nguyễn Thị Định là một trong những người lãnh đạo; “Đội quân tóc dài” ra đời.','Ngày 20/12/1960, Mặt trận Dân tộc Giải phóng miền Nam Việt Nam được thành lập.']},
{d:'Tết Mậu Thân 1968',t:'Tổng tiến công và nổi dậy',p:'Đòn tiến công đồng loạt vào các đô thị miền Nam.',img:fp('Saigon%2C_Vietnam....Rubble_and_the_remains_of_barbed_wire_line_the_streets_of_Cholon%2C_a_suburb_of_Saigon_that_was_burned_by_South_Vietnamese_army_troops_in_an_effort_to_flush_out_any_Viet_Cong_that_remained_after_th%28...%29_-_NARA_-_558530.gif'),art:'back',cap:'Đổ nát ở Chợ Lớn sau giao tranh Mậu Thân · Wikimedia Commons',m:['Mở đầu đêm Giao thừa và rạng sáng Tết Mậu Thân, cuối tháng 1/1968.','Nhiều mục tiêu tại Sài Gòn, Huế và các đô thị bị tiến công; hai bên và dân thường chịu tổn thất lớn.','Mỹ phải xuống thang chiến tranh và chấp nhận đàm phán tại Paris.']},
{d:'18 – 29/12/1972',t:'Điện Biên Phủ trên không',p:'12 ngày đêm bảo vệ bầu trời Hà Nội, Hải Phòng.',img:fp('Wreckage_of_B52_bomber%2C_downtown_Hanoi%2C_Vietnam.jpg'),art:'back',cap:'Xác máy bay B-52 tại Hà Nội · Wikimedia Commons',m:['Mỹ dùng máy bay B-52 tập kích Hà Nội, Hải Phòng và nhiều nơi khác.','Theo số liệu phía Việt Nam, 81 máy bay bị bắn rơi, trong đó có 34 chiếc B-52.','Thắng lợi góp phần buộc Mỹ ký Hiệp định Paris.']},
{d:'27/1/1973',t:'Hiệp định Paris',p:'Mỹ cam kết chấm dứt chiến tranh và rút quân.',art:'paris',cap:'Hình minh họa tự vẽ, không phải văn bản thật',m:['Mỹ cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam.','Quân Mỹ và đồng minh phải rút khỏi miền Nam trong 60 ngày.','Ngày 29/3/1973, đơn vị lính Mỹ cuối cùng rời miền Nam.']},
{d:'30/4/1975',t:'Đại thắng mùa Xuân',p:'Miền Nam hoàn toàn giải phóng, non sông thu về một mối.',img:IMG.my,art:'back',cap:'Xe tăng quân giải phóng tiến vào thành phố, 1975',m:['Chiến dịch Tây Nguyên mở màn tháng 3/1975, tiếp đó là Chiến dịch Huế – Đà Nẵng.','Chiến dịch Hồ Chí Minh diễn ra từ 26/4 đến 30/4/1975.','Trưa 30/4, cờ giải phóng tung bay trên Dinh Độc Lập.']}]}};
const art=x=>`<span class="in">${A[x.art]()}${x.img?`<img class="${x.map?'map':x.crop?'crop':''}" src="${x.img}" alt="${x.cap}" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`;
const door=(cls,cover,plate,label,attr)=>`<button class="door ${cls}" ${attr} aria-label="${label}"><span class="scene">${cover?`<img src="${IMG[cover]}" alt="">`:''}</span><span class="leaves"><span class="leaf l"></span><span class="leaf r"></span></span><span class="plate">${plate}</span></button>`;
const lobby=$('#lobby'),hall=$('#hall'),sc=$('#hscroll'),stage=$('#hstage'),world=$('#hworld'),exh=$('#hexh'),nav=$('#hnav');
const seen=new Set();let war=null,N=0,pend=false,cur=-1,busy=false;
const isStill=()=>document.documentElement.classList.contains('still');
function showLobby(two){busy=false;lobby.innerHTML=two?`<button class="btn ghost lback">← Đóng cửa</button><div class="doors">${['p','m'].map(k=>{const w=W[k];return `<div class="doorwrap">${door(w.cls,w.cover,w.no,'Vào '+w.name,`data-war="${k}"`)}<h3>${w.name}<br>(${w.years})</h3><p>${w.blurb}</p>${seen.has(k)?'<span class="seen">✓ Đã tham quan</span>':''}</div>`}).join('')}</div><p class="lhint">Chọn một cánh cửa để bước vào.</p>`
:`<div class="doors"><div class="doorwrap">${door('','cd0','30','Mở cửa bảo tàng','data-main')}<h3>Cánh cửa lịch sử<br>(1946 – 1975)</h3></div></div><p class="lhint">Chạm vào cửa để mở.</p>`}
function walkIn(btn,then){if(busy)return;busy=true;btn.classList.add('open');lobby.classList.add('diving');setTimeout(()=>lobby.classList.remove('diving'),1350);setTimeout(()=>btn.classList.add('zoom'),isStill()?0:450);setTimeout(()=>{busy=false;then()},isStill()?50:1300)}
lobby.onclick=e=>{if(e.target.closest('.lback')){showLobby(false);return}const b=e.target.closest('.door');if(!b)return;
if('main' in b.dataset)walkIn(b,()=>showLobby(true));else walkIn(b,()=>enter(b.dataset.war))};
function enter(k){war=k;seen.add(k);cur=-1;const w=W[k],other=k==='p'?'m':'p',o=W[other],done=seen.has(other);
hall.className=w.cls;$('#htitle').textContent=`${w.name} (${w.years})`;
const end=done?`<div class="hs endd"><h3>Bạn đã đi hết cả hai chặng đường</h3>${door('','cd2','★','Trở về sảnh','data-home')}<p>Mở cửa để trở về sảnh chính.</p></div>`
:`<div class="hs endd"><h3>Cuối đường: cánh cửa ${o.name} (${o.years})</h3>${door(o.cls,o.cover,o.no,'Đi tiếp vào '+o.name,`data-next="${other}"`)}<p>Chạm vào cửa để đi tiếp.</p></div>`;
build(w,end);
N=w.s.length+1;nav.innerHTML=Array.from({length:N},(_,i)=>`<button data-go="${i}" aria-label="${i<N-1?'Phòng '+(i+1)+': '+w.s[i].t:'Cánh cửa cuối đường'}"><i></i><span>${i<N-1?w.s[i].d.match(/\d{4}/g).pop():'Cửa'}</span></button>`).join('')+'<u id="hprog"></u>';
if(!hall.open)hall.showModal();else{hall.style.animation='none';void hall.offsetWidth;hall.style.animation=''}
$('#hrun').style.height=(N*100)+'%';sc.scrollTop=0;document.body.style.overflow='hidden';sv=-1.05;last=0;run();sc.focus({preventScroll:true})}
const clamp=v=>Math.max(0,Math.min(1,v));
const L=1900,P=1000;let drawn='',sv=0,last=0,raf=0,mx=0,my=0,lx=0,ly=0;
function build(w,end){drawn='';const n=w.s.length+1;
world.innerHTML=Array.from({length:n},(_,i)=>{const x=w.s[i],y=x||w.s[i-1],side=k=>{const a=w.s[(i+k)%w.s.length];return `<div class="pl wall ${k?'wr':'wl'}"><div class="mini">${art(a)}</div><div class="mini">${art(w.s[(i+k+2)%w.s.length])}</div></div>`};
const label=x?`PHÒNG ${i+1} · ${x.d}`:'CUỐI HÀNH LANG',name=x?x.t:'Cánh cửa tiếp theo';
const portal=`<div class="pl portal"><svg preserveAspectRatio="none" aria-hidden="true"><path class="pw" fill-rule="evenodd"/><path class="pg2"/><path class="pg"/><path class="pf"/></svg><div class="plabel"><small>${label}</small><b>${name}</b></div></div>`;
const body=x?`<article class="hs ${i%2?'alt':''}"><button class="art" data-i="${i}" aria-label="Xem chi tiết: ${x.t}">${art(x)}<span class="zoomtip">🔍 Xem chi tiết</span></button><div class="plaque"><small>PHÒNG ${i+1} / ${w.s.length}</small><time>${x.d}</time><h3>${x.t}</h3><p>${x.p}</p><button class="btn" data-i="${i}">Đọc thêm</button></div></article>`:end;
const gem=x?`<div class="gem"><div class="box3" style="--w:74px;--h:74px;--c:#b98d3ecc;--t:9s">${[0,1,2,3,4,5].map(j=>`<i>${j<4?x.d.match(/\d{4}/g).pop():'★'}</i>`).join('')}</div></div>`:'';
return `<div class="room">${side(0)}${side(1)}<div class="pl floor"></div><div class="pl ceil"></div>${portal}${body}${gem}</div>`}).join('');
exh.replaceChildren(...[...world.querySelectorAll('.room>.hs')]);size()}
function size(){const vw=stage.clientWidth,vh=stage.clientHeight,W=Math.round(Math.max(vw*1.45,vw<760?620:1500)),H=Math.round(Math.max(vh*1.3,800));
stage.style.setProperty('--W',W+'px');stage.style.setProperty('--H',H+'px');stage.style.setProperty('--L',L+'px');
const a=Math.min(W*.5,Math.max(vw*.74,300)),b=H*.8,x0=(W-a)/2,x1=x0+a,top=H-b;
const arch=g=>`M${x0-g} ${H}V${top+a*.42}C${x0-g} ${top-g*1.3} ${x1+g} ${top-g*1.3} ${x1+g} ${top+a*.42}V${H}`;
world.querySelectorAll('.portal').forEach(p=>{const s=p.querySelector('svg');s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.querySelector('.pw').setAttribute('d',`M0 0H${W}V${H}H0Z${arch(0)}Z`);s.querySelector('.pg').setAttribute('d',arch(4));s.querySelector('.pg2').setAttribute('d',arch(4));s.querySelector('.pf').setAttribute('d',arch(28));p.querySelector('.plabel').style.top=Math.max(8,top-130)+'px'})}
const target=()=>{const max=sc.scrollHeight-sc.clientHeight,raw=(max>0?clamp(sc.scrollTop/max):0)*(N-1),i0=Math.min(N-2,Math.floor(raw));let f=clamp((raw-i0-.14)/.72);f=f*f*(3-2*f);return i0+f};
function draw(s){const rooms=[...world.children],els=[...exh.children];
const H=stage.clientHeight,room=H-70-120,fit=Math.min(1,room/(Math.max(...els.map(e=>e.offsetHeight))+10));
rooms.forEach((r,i)=>{const d=s-i,vis=d>-2.3&&d<.75;r.style.display=vis?'':'none';if(!vis){els[i].style.visibility='hidden';els[i].inert=true;return}
const z=d*L;r.style.transform=`translateZ(${-i*L}px)`;
const fog=clamp(1.12+d*.42);
r.querySelectorAll('.pl:not(.portal)').forEach(p=>p.style.opacity=fog.toFixed(3));
const pz=z+L*.56,po=clamp((760-pz)/360)*clamp(1.35+d*.55),p=r.querySelector('.portal');p.style.opacity=po.toFixed(3);p.style.visibility=po<.01?'hidden':'visible';
const e=els[i],o=d>0?clamp(1-d*2.6):clamp(1+d*.97),near=Math.abs(d)<.3;
e.style.top=(66+room/2)+'px';e.style.transform=`translate(-50%,-50%) perspective(1000px) translate3d(${(d<0?(i%2?1:-1)*-d*160:0)-lx*28}px,${-ly*18}px,${Math.min(d,.5)*1500}px) rotateY(${(lx*5).toFixed(2)}deg) scale(${fit})`;e.style.setProperty('--o',o.toFixed(3));e.style.visibility=o<.01?'hidden':'visible';e.inert=!near;
const g=r.querySelector('.gem');if(g){g.style.opacity='';g.style.setProperty('--o',(o*.95).toFixed(3));g.style.visibility=e.style.visibility}});
const frac=s-Math.floor(s),walk=Math.sin(frac*Math.PI),turn=walk*(Math.floor(s)%2?-5:5),bob=Math.sin(s*Math.PI*8)*walk*7;
lx+=(mx-lx)*.07;ly+=(my-ly)*.07;
world.style.transform=`translateZ(${P}px) rotateX(${(-ly*4).toFixed(2)}deg) rotateY(${(lx*8+turn).toFixed(2)}deg) translateZ(${-P}px) translate3d(0,${bob.toFixed(1)}px,${(s*L).toFixed(1)}px)`;
stage.classList.toggle('walking',walk>.25);
const n=Math.max(0,Math.round(s));if(n!==cur){cur=n;nav.querySelectorAll('button').forEach((b,i)=>i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}
const pr=$('#hprog');if(pr)pr.style.transform=`scaleX(${clamp(s/(N-1))})`;
$('#hhint').textContent=n===N-1?'':'Cuộn để dạo bước · rê chuột để nhìn quanh · bấm tranh để xem'}
function frame(t){raf=0;if(!hall.open)return;if(isStill()){world.removeAttribute('style');[...world.querySelectorAll('.room,.gem'),...exh.children].forEach(e=>{e.removeAttribute('style');e.inert=false});return}
const dt=last?Math.min(80,t-last):16;last=t;const goal=target();sv+=(goal-sv)*(1-Math.exp(-dt/230));if(Math.abs(goal-sv)<.0008)sv=goal;const key=sv.toFixed(4)+(Math.abs(mx-lx)<.004&&Math.abs(my-ly)<.004?mx+','+my:t)+stage.clientWidth+'x'+stage.clientHeight+cur+war;if(key!==drawn){drawn=key;draw(sv)}raf=requestAnimationFrame(frame)}
const run=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const go=i=>{const max=sc.scrollHeight-sc.clientHeight;sc.scrollTo({top:max*Math.max(0,Math.min(N-1,i))/(N-1),behavior:isStill()?'auto':'smooth'})};
addEventListener('resize',()=>{if(hall.open){size();run()}});
hall.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
function detail(i){const x=W[war].s[i];$('#dtIn').innerHTML=`<div class="art">${art(x)}</div><div class="tx"><time>${x.d}</time><h3>${x.t}</h3><small>${x.cap}</small><p>${x.p}</p><ul>${x.m.map(m=>`<li>${m}</li>`).join('')}</ul><button class="btn" id="dtx">Đóng</button></div>`;$('#dt').showModal();$('#dtIn').scrollTop=0;$('#dtx').onclick=()=>$('#dt').close()}
exh.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('i' in b.dataset)detail(+b.dataset.i);else if('next' in b.dataset)walkIn(b,()=>enter(b.dataset.next));else if('home' in b.dataset)walkIn(b,()=>hall.close())};
nav.onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.go)};
$('#hexit').onclick=()=>hall.close();
hall.addEventListener('close',()=>{document.body.style.overflow='';world.innerHTML='';exh.innerHTML='';showLobby(true)});
hall.addEventListener('keydown',e=>{if($('#dt').open)return;if(['ArrowDown','PageDown','ArrowRight'].includes(e.key)){e.preventDefault();go(cur+1)}if(['ArrowUp','PageUp','ArrowLeft'].includes(e.key)){e.preventDefault();go(cur-1)}});
showLobby(false)})();

/* ===== LỜI KÊU GỌI TOÀN QUỐC KHÁNG CHIẾN ===== */
(()=>{const au=$('#loikeugoi'),btn=$('#loibtn'),sec=$('#khaiquat');let inView=false,off=false;
const label=()=>{btn.textContent=!au.paused?'⏸ Đang phát lời kêu gọi':au.ended?'↻ Nghe lại lời kêu gọi':'▶ Nghe lời kêu gọi 19/12/1946'};
function sync(){btn.hidden=!inView;if(inView&&!off&&!au.ended)au.play().catch(label);else if(!inView)au.pause();label()}
new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v!==inView){inView=v;sync()}},{rootMargin:'-30% 0px -30% 0px'}).observe(sec);
btn.onclick=()=>{if(au.paused){off=false;if(au.ended)au.currentTime=0;au.play().catch(label)}else{off=true;au.pause()}};
const first=e=>{if(btn.contains(e.target))return;removeEventListener('click',first);removeEventListener('keydown',first);if(inView&&au.paused)sync()};
addEventListener('click',first);addEventListener('keydown',first);
['play','pause','ended'].forEach(ev=>au.addEventListener(ev,label));label()})();

