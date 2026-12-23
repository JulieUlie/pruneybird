// Generates the streamer artwork (defs + svg) that is pasted into site/index.html between "you: a blonde streamer" and "TV + console".
// Local units: 2 per room unit, origin at (686,396). Use: const {defs,svg}=require("./streamer.cjs")
let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,f=n=>+n.toFixed(1),lerp=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.floor(rnd()*a.length)];
const smooth=(P,move=true)=>{let d=move?`M${f(P[0][0])} ${f(P[0][1])}`:'';for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d};
const LIGHT=['#fdf4d6','#f6e6b8','#f0dba6'],MID=['#e6cd97','#dcbf86','#d2b277'],DEEP=['#b8955c','#a07c48','#8d6b3c'];
// a lock of hair between two guide lines, strand by strand from the parting to the tips
function lock(A,B,n,{dark=0,w=1.5,ragged=.14,op=.8,wave=2.5,ph=0}={}){
  const by={};
  for(let i=0;i<n;i++){
    const t=Math.min(1,Math.max(0,(i+rnd())/n)),end=A.length-1-rnd()*rnd()*ragged*A.length*(1.6),P=[];
    const p1=rnd()*.8,j0=(rnd()-.5)*.1;
    for(let k=0;k<=Math.floor(end);k++){const s=t+j0*Math.sin(k*.9+p1*6),q=wave*Math.sin(k*1.15+ph+p1)*(k/A.length);P.push([lerp(A[k][0],B[k][0],s)+q,lerp(A[k][1],B[k][1],s)])}
    const k=Math.floor(end),r=end-k;if(k<A.length-1&&r>.15){P.push([lerp(lerp(A[k][0],A[k+1][0],r),lerp(B[k][0],B[k+1][0],r),t),lerp(lerp(A[k][1],A[k+1][1],r),lerp(B[k][1],B[k+1][1],r),t)])}
    // edges of the lock are deeper, the middle catches the light
    const m=1-Math.abs(t-.42)*2,x=rnd()*.9+m*.75-dark,c=pick(x>1.05?LIGHT:x>.5?MID:DEEP),ww=f(w*(.55+rnd()*.9)*(x>1.05?.8:1));
    ((by[c+'|'+ww]=by[c+'|'+ww]||[])).push(smooth(P));
  }
  return `<g fill="none" stroke-linecap="round" opacity="${op}">`+Object.entries(by).sort(()=>rnd()-.5).map(([k,d])=>{const [c,ww]=k.split('|');return `<path d="${d.join('')}" stroke="${c}" stroke-width="${ww}"/>`}).join('')+'</g>';
}
const shape=(A,B)=>smooth(A)+'L'+smooth([...B].reverse()).slice(1)+'Z';
const mir=P=>P.map(([x,y])=>[-x,y]);

const HX=-10,HY=-89,HS=.82,HEAD=`translate(${HX} ${HY}) rotate(-5) scale(${HS})`;
const Lo=[[10,-94],[-36,-92],[-64,-62],[-71,-16],[-75,30],[-84,74],[-83,116],[-70,154],[-66,190],[-46,226],[-34,246]],Li=[[12,-66],[-10,-60],[-33,-36],[-45,-2],[-46,34],[-44,66],[-50,100],[-41,138],[-29,172],[-31,206],[-30,238]];
const Ro=[[14,-94],[47,-88],[67,-58],[71,-14],[75,30],[83,70],[86,108],[75,146],[69,180],[54,210],[38,228]],Ri=[[12,-66],[27,-56],[41,-32],[46,-2],[46,34],[44,66],[53,98],[46,132],[35,160],[36,190],[34,220]];
const BLo=[[11,-90],[-13,-78],[-37,-50],[-50,-16],[-57,12],[-70,38],[-80,56]],BLi=[[12,-62],[-1,-54],[-18,-42],[-33,-22],[-45,2],[-60,28],[-74,50]];
const BRo=[[13,-90],[34,-77],[51,-48],[58,-14],[63,12],[74,36],[82,52]],BRi=[[12,-62],[21,-53],[33,-38],[43,-18],[52,4],[65,26],[77,46]];

const defs=`
<linearGradient id="yHood" gradientUnits="userSpaceOnUse" x1="-90" y1="-20" x2="80" y2="190"><stop offset="0" stop-color="#ded5f0"/><stop offset=".4" stop-color="#bfb1dd"/><stop offset=".75" stop-color="#a08fc6"/><stop offset="1" stop-color="#7d6ba6"/></linearGradient>
<linearGradient id="yLeg" gradientUnits="userSpaceOnUse" x1="-50" y1="186" x2="30" y2="326"><stop offset="0" stop-color="#37304b"/><stop offset=".3" stop-color="#5d547a"/><stop offset=".62" stop-color="#4a4264"/><stop offset="1" stop-color="#2d2840"/></linearGradient>
<linearGradient id="yHair" gradientUnits="userSpaceOnUse" x1="0" y1="-95" x2="0" y2="226"><stop offset="0" stop-color="#cdad72"/><stop offset=".12" stop-color="#e9d29c"/><stop offset=".34" stop-color="#d9bd85"/><stop offset=".6" stop-color="#ead5a2"/><stop offset="1" stop-color="#c8a669"/></linearGradient>
<linearGradient id="yFade" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="0" y2="96"><stop offset="0" stop-color="#5a4a84" stop-opacity="0"/><stop offset="1" stop-color="#5a4a84" stop-opacity=".8"/></linearGradient>
<radialGradient id="ySkin" cx=".42" cy=".4" r=".72"><stop offset="0" stop-color="#fdeee4"/><stop offset=".55" stop-color="#f6dccb"/><stop offset=".85" stop-color="#e8c0ab"/><stop offset="1" stop-color="#d3a08b"/></radialGradient>
<clipPath id="yFace"><path d="M-46-14C-48 12-43 32-28 50C-17 60-8 65 0 65S17 60 28 50C43 32 48 12 46-14C47-72-47-72-46-14Z"/></clipPath>
<clipPath id="yBody"><path id="yBodyP" clip-rule="evenodd" d="BODY"/></clipPath>
<clipPath id="yLegA"><path d="LEGA"/></clipPath><clipPath id="yLegB"><path d="LEGB"/></clipPath>
<clipPath id="yEl"><path d="M-33.5 6C-29.500-2.500-17-4-10.500 7.500C-15 12.500-27.500 13.500-33.500 6Z"/></clipPath><clipPath id="yEr"><path d="M33.500 6C29.500-2.500 17-4 10.500 7.500C15 12.500 27.500 13.500 33.500 6Z"/></clipPath>
<filter id="yOne" x="-20%" y="-10%" width="140%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feOffset in="b" dx="-7" dy="-5" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="#2a1740" flood-opacity=".55"/><feComposite in2="edge" operator="in" result="sh"/><feOffset in="b" dx="6" dy="5" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="e2"/><feFlood flood-color="#fff1d2" flood-opacity=".5"/><feComposite in2="e2" operator="in" result="li"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="li"/></feMerge></filter>`;
// one silhouette for torso and both arms, with the open space between waist and arms left out
const BODY='M-30-2C-44 3-60 5-71 11C-84 18-88 34-90 53C-93 79-103 99-103 120C-102 140-92 153-80 162L-58 176V200H58V176L82 163C96 154 108 141 110 121C111 99 109 80 108 58C107 34 104 17 92 11C76 4 48 4 30-2C20 24-20 24-30-2Z'+
 'M-63 56C-66 80-74 98-78 112C-75 122-65 131-56 137C-47 130-43 120-44 110C-46 92-58 76-63 56ZM66 58C71 80 80 98 84 112C80 122 67 131 56 137C47 130 43 120 44 110C46 92 60 78 66 58Z';
const LEG='M-57 172C-62 190-60 210-55 228C-45 260-14 288 11 319H34C28 296 10 268 1 238C-1 226 0 210 1 196V170C-20 166-40 167-57 172Z',LEG2='M57 172C62 190 60 210 55 228C45 260 14 288-11 319H-34C-28 296-10 268-1 238C1 226 0 210-1 196V170C20 166 40 167 57 172Z';

const slipper=s=>`<g transform="scale(${-s} 1) translate(1 92) scale(.74)">
<ellipse cx="-44" cy="352" rx="42" ry="7" fill="#190c08" opacity=".5" filter="url(#b3)"/>
<path d="M-62 309C-86 303-94 325-83 342C-74 340-64 330-58 316ZM-26 309C-2 303 6 325-5 342C-14 340-24 330-30 316Z" fill="#eadde2"/><path d="M-66 314C-80 311-85 324-80 335C-73 331-66 324-62 317ZM-22 314C-8 311-3 324-8 335C-15 331-22 324-26 317Z" fill="#e2b0c0" opacity=".8" filter="url(#b1)"/>
<path d="M-80 336C-82 316-64 304-44 304S-6 316-8 336C-10 350-28 354-44 354S-78 350-80 336Z" fill="url(#fluff)"/>
<circle cx="-55" cy="334" r="2.6" fill="#30232a"/><circle cx="-33" cy="334" r="2.6" fill="#30232a"/><circle cx="-54.2" cy="333.2" r=".8" fill="#fff"/><circle cx="-32.2" cy="333.2" r=".8" fill="#fff"/><path d="M-47 340h6l-3 3.500z" fill="#cc899d"/><g fill="#e2b0c0" opacity=".6" filter="url(#b1)"><ellipse cx="-62" cy="341" rx="4" ry="2.5"/><ellipse cx="-26" cy="341" rx="4" ry="2.5"/></g></g>`;
// the fluffy rim of a slipper closes around the ankle
const cuff=s=>`<path d="M${s*7} 320C${s*8} 311 ${s*37} 310 ${s*39} 319C${s*40} 330 ${s*8} 331 ${s*7} 320Z" fill="#f6edf0"/><path d="M${s*9} 323C${s*18} 329 ${s*32} 328 ${s*38.500} 322" stroke="#c3acb5" stroke-width="2.400" opacity=".55" fill="none" filter="url(#b1)"/>`;

const eye=(c,clip,s)=>`<g clip-path="url(#${clip})"><rect x="${c-14}" y="-8" width="28" height="24" fill="#fbf7f6"/><circle cx="${c}" cy="4.200" r="7.700" fill="#24405f"/><circle cx="${c}" cy="4.200" r="7" fill="url(#iris)"/><path d="${Array.from({length:18},(_,i)=>{const a=i*.349;return `M${f(c+Math.cos(a)*3.4)} ${f(4.2+Math.sin(a)*3.4)}L${f(c+Math.cos(a)*6.2)} ${f(4.2+Math.sin(a)*6.2)}`}).join('')}" stroke="#e4f2fa" stroke-width=".5" opacity=".5"/><circle cx="${c}" cy="4.200" r="3.100" fill="#0e1420"/><path d="M${c-15}-9h30v9q-15-6-30 1z" fill="#442e3a" opacity=".42" filter="url(#b1)"/></g><circle cx="${c-2.600}" cy="1.400" r="2.100" fill="#fff"/><circle cx="${c+2.800}" cy="7" r="1" fill="#fff" opacity=".85"/>
<g transform="scale(${s} 1)"><path d="M-10 7.800C-15.500-1.500-28-2.500-33 5.600L-39.500 1.400C-36 1.600-35 .8-34 -.6C-28-8-14.500-6-10 7.800Z" fill="#3a2823"/><path d="M-36.500 .4l-3-2.400M-34-1.800l-2.600-2.900M-30.500-3.900l-1.900-3.200M-26.500-5.200l-1.100-3" stroke="#3a2823" stroke-width=".8" stroke-linecap="round"/><path d="M-32 8.600C-27 13.800-16.500 13.500-11.500 8.800" stroke="#9c6c5e" stroke-width=".8" fill="none" opacity=".7"/><path d="M-35-5C-29-10.500-17-10-10.500-2" stroke="#b0776a" stroke-width="1" fill="none" opacity=".7"/>
<path d="M-38-13C-31-20-20-20-10.500-15C-20-17.200-31-16.500-38-13Z" fill="#94703f" stroke="#94703f" stroke-width="1.200" stroke-linejoin="round" opacity=".85"/></g>`;

const cup=s=>`<g transform="scale(${s} 1)"><rect x="-77" y="-19" width="21" height="50" rx="10.500" fill="url(#cup)"/><rect x="-73" y="-11" width="12" height="34" rx="6" fill="none" stroke="#e58cad" stroke-width="4" opacity=".45" filter="url(#b1)"/><rect x="-73" y="-11" width="12" height="34" rx="6" fill="none" stroke="#f0bbcd" stroke-width="1.700"/><path d="M-74-10q2-5 7-6" stroke="#fff" stroke-width="1.300" fill="none" opacity=".5"/></g>`;

const svg=`<!-- you: a blonde streamer, painted as one figure -->
<g id="you" transform="translate(686 396) scale(.5)">
<path d="M-96 40C-130 110-120 196-80 214H84C124 196 134 110 100 40Z" fill="#132d2b" opacity=".5" filter="url(#b7)"/>
<ellipse cx="4" cy="354" rx="84" ry="7" fill="#190c08" opacity=".35" filter="url(#b3)"/>
<g filter="url(#yOne)">
<!-- hair behind the neck and shoulders -->
<g transform="${HEAD}"><path d="M-66-40C-84 10-92 70-88 120C-80 168-20 176 0 176S84 168 92 120C94 70 86 10 66-40Z" fill="#a9844f"/>${lock([[-66,-40],[-76,0],[-84,40],[-92,80],[-88,120],[-74,160]],[[0,-40],[-6,0],[-10,40],[-12,80],[-10,120],[-8,160]],46,{dark:.75,w:2})}${lock([[66,-40],[76,0],[84,40],[94,80],[92,120],[78,160]],[[0,-40],[6,0],[10,40],[12,80],[10,120],[8,160]],46,{dark:.75,w:2})}<path d="M-50 10H50L58 176H-58Z" fill="#4a3220" opacity=".5" filter="url(#b7)"/></g>
<!-- hood lying behind the neck -->
<path d="M-57 4C-62-18-38-33 0-33S62-18 57 4C46 24-46 24-57 4Z" fill="url(#yHood)"/><ellipse cx="0" cy="-16" rx="42" ry="14" fill="#54467c" opacity=".5" filter="url(#b3)"/><path d="M-39 0C-39-18-20-25 0-25S39-18 39 0C30 22-30 22-39 0Z" fill="#443868" opacity=".9" filter="url(#b1)"/>
<!-- neck: starts well inside the jaw, so head, neck and shoulders are one run of skin -->
<path d="M-22-84C-21-50-19-34-23-20C-27-8-36-2-46 4C-30 34 30 34 46 4C36-2 27-8 22-20C16-34 13-50 12-84Z" fill="#f3d3c0"/><path d="M-25-62C-17-24 8-24 16-62V-30C10-12-14-12-22-26Z" fill="#a5644f" opacity=".5" filter="url(#b3)"/><path d="M14-40C15-24 20-12 32-4C22 0 12-8 9-22Z" fill="#a5644f" opacity=".22" filter="url(#b3)"/><path d="M-26 5C-17 7-10 10-4 15M26 5C17 7 10 10 5 15" stroke="#b87f6a" stroke-width="1.400" fill="none" opacity=".45" stroke-linecap="round" filter="url(#b1)"/>
<!-- torso and arms: one shape, one light -->
<path fill-rule="evenodd" d="${BODY}" fill="url(#yHood)"/>
<g clip-path="url(#yBody)">
<path d="M-90 14C-70 6-50 6-34 14C-44 44-52 60-60 66C-78 60-92 40-90 14Z" fill="#fff" opacity=".3" filter="url(#b7)"/>
<path d="M-98 40C-102 72-108 96-108 120" stroke="#fff" stroke-width="9" opacity=".34" fill="none" filter="url(#b3)"/><path d="M90 40C94 72 100 96 100 118" stroke="#fff" stroke-width="6" opacity=".18" fill="none" filter="url(#b3)"/>
<path d="M30 20C50 60 44 110 40 150H64C70 100 72 60 60 20Z" fill="#4c3c78" opacity=".3" filter="url(#b7)"/><path d="M-36 96C-20 110 20 112 40 92V170H-40Z" fill="#4c3c78" opacity=".3" filter="url(#b7)"/>
<g fill="none" stroke-linecap="round"><path d="M-66 26C-62 44-61 54-62 66M72 26C68 44 66 54 66 68" stroke="url(#yFade)" stroke-width="5" filter="url(#b1)"/><path d="M-66 30C-62 46-61 56-61.500 66M72 30C68 46 66 56 65.500 68" stroke="url(#yFade)" stroke-width="1.300"/>
<g stroke="#5a4a84" stroke-width="3" opacity=".42" filter="url(#b1)"><path d="M-82 112C-92 110-102 112-110 118M-80 116C-88 122-98 132-104 140M-84 104C-92 100-100 99-108 101M87 112C97 112 106 116 114 124M85 116C91 126 99 136 106 142M89 102C97 97 105 96 112 98"/><path d="M-46 104C-34 110-22 111-10 108M46 100C36 108 24 111 14 110M-50 88C-42 92-34 93-28 92M52 84C44 90 36 92 30 91"/></g>
<g stroke="#fff" stroke-width="1.600" opacity=".35" filter="url(#b1)"><path d="M-86 108C-94 105-102 106-109 110M-42 99C-32 104-22 105-12 103M91 106C99 106 107 109 113 115"/></g></g>
</g>
<!-- the hood's front edge crosses at the collar -->
<path d="M-57 1C-58 24-28 43 0 46C28 43 58 24 57 1C53-8 43-8 37-3C33 13 14 26 0 29C-14 26-33 13-37-3C-43-8-53-8-57 1Z" fill="url(#yHood)"/><path d="M-57 4C-54 26-28 43 0 46C28 43 54 26 57 4" stroke="#5a4a84" stroke-width="4" fill="none" opacity=".45" filter="url(#b1)"/><path d="M-37-3C-33 13-14 26 0 29C14 26 33 13 37-3" stroke="#5a4a84" stroke-width="2.400" fill="none" opacity=".6" filter="url(#b1)"/><path d="M-48 2C-42 20-20 33 0 37" stroke="#fff" stroke-width="5" fill="none" opacity=".4" filter="url(#b1)"/><path d="M0 29V46" stroke="#5a4a84" stroke-width="1.600" opacity=".4" filter="url(#b1)"/>
<g fill="none" stroke-linecap="round"><path d="M-9 41C-12 54-9 64-12 82M12 41C16 52 13 62 16 76" stroke="#5a4a84" stroke-width="4" opacity=".4" filter="url(#b1)"/><path d="M-10 40C-13 53-10 63-13 80M11 40C15 51 12 61 15 74" stroke="#f7f1fb" stroke-width="2.200"/></g><path d="M-14.800 79h3.600v7h-3.600zM13.200 73h3.600v7h-3.600z" fill="#dd9db4"/>
<!-- legs: knees together under the laptop, ankles crossed -->
${slipper(1)}
<path d="${LEG}" fill="url(#yLeg)"/><g clip-path="url(#yLegA)"><ellipse cx="-38" cy="216" rx="10" ry="34" fill="#c0b6da" opacity=".5" filter="url(#b7)" transform="rotate(-8 -38 216)"/><path d="M-36 246C-24 272 0 300 20 326" stroke="#a79cc6" stroke-width="7" opacity=".34" fill="none" filter="url(#b3)"/><path d="M4 176V236C10 270 2 284-20 316" stroke="#100c19" stroke-width="20" opacity=".6" fill="none" filter="url(#b3)"/><path d="M-80 164H80V182H-80Z" fill="#16121f" opacity=".55" filter="url(#b3)"/></g>
${slipper(-1)}
<path d="${LEG2}" fill="url(#yLeg)"/><g clip-path="url(#yLegB)"><ellipse cx="24" cy="216" rx="10" ry="34" fill="#c0b6da" opacity=".44" filter="url(#b7)" transform="rotate(8 24 216)"/><path d="M26 246C16 270-6 298-24 326" stroke="#a79cc6" stroke-width="7" opacity=".36" fill="none" filter="url(#b3)"/><path d="M60 180C62 214 54 240 40 262C24 286 6 308-6 330" stroke="#14101d" stroke-width="10" opacity=".45" fill="none" filter="url(#b3)"/><path d="M-80 164H80V182H-80Z" fill="#16121f" opacity=".55" filter="url(#b3)"/><path d="M1 176V236" stroke="#100c19" stroke-width="5" opacity=".5" fill="none" filter="url(#b1)"/></g>
${cuff(1)}${cuff(-1)}
<!-- laptop on her lap, lid facing us -->
<path d="M-70 112H70L74 200H-74Z" fill="#251a3c" opacity=".5" filter="url(#b7)"/>
<path d="M-60 116H60Q67 116 66.500 123L64 188Q63.800 194 57 194H-57Q-63.800 194-64 188L-66.500 123Q-67 116-60 116Z" fill="url(#lidL)" stroke="#8f8a9f" stroke-width=".9"/><path d="M-60 117.300H60" stroke="#fff" stroke-width="1.500" opacity=".85"/><path d="M-66 123q0-7 6-7H14L-32 194H-57q-7 0-7-6z" fill="#fff" opacity=".2"/><path d="M-65 176H65L63 194H-63Z" fill="#595469" opacity=".28" filter="url(#b3)"/><path d="M-66 194H66" stroke="#6e697e" stroke-width="2.600" stroke-linecap="round"/>
<g transform="translate(0 53) scale(.84)"><path d="M0 146C-22 128-27 116-22 107C-17 98-5 100 0 110C5 100 17 98 22 107C27 116 22 128 0 146Z" fill="#7e445c" opacity=".3" transform="translate(1.500 2)"/><path d="M0 145C-22 127-27 115-22 106C-17 97-5 99 0 109C5 99 17 97 22 106C27 115 22 127 0 145Z" fill="#d991a8" stroke="#fff" stroke-width="2"/><path d="M-16 109q3-4 8-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>
<path d="M-46 152l4 8.6 9.4 1-7 6.4 2 9.4-8.4-4.8-8.4 4.8 2-9.4-7-6.4 9.4-1z" transform="translate(-11.500 44) scale(.78)" fill="#e5c67b" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/>
<g transform="translate(-2 58) scale(.86)"><rect x="30" y="76" width="40" height="18" rx="5" fill="#b94f62"/><circle cx="37.500" cy="85" r="2.600" fill="#fff"/><text x="54" y="89.600" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="12.500" fill="#fff">LIVE</text></g>
</g>
<!-- face -->
<g transform="${HEAD}">
<path d="M-46-14C-48 12-43 32-28 50C-17 60-8 65 0 65S17 60 28 50C43 32 48 12 46-14C47-72-47-72-46-14Z" fill="url(#ySkin)"/>
<g clip-path="url(#yFace)"><path d="M-60-80H60V-12C48-34 30-46 12-52C-12-46-36-26-60 2Z" fill="#a5644f" opacity=".38" filter="url(#b3)"/><path d="M-60-20C-44 10-44 30-34 56H-70Z" fill="#a5644f" opacity=".3" filter="url(#b3)"/><path d="M52-20C42 10 38 38 14 66H70V-20Z" fill="#b1705f" opacity=".34" filter="url(#b7)"/>
<ellipse cx="-29" cy="14" rx="12" ry="7" fill="#e58f94" opacity=".42" filter="url(#b3)"/><ellipse cx="30" cy="14" rx="12" ry="7" fill="#e58f94" opacity=".42" filter="url(#b3)"/><ellipse cx="-28" cy="7" rx="8" ry="3" fill="#fff" opacity=".45" filter="url(#b1)"/><ellipse cx="0" cy="55" rx="6" ry="2.500" fill="#fff" opacity=".35" filter="url(#b1)"/>
<g fill="#b27c66" opacity=".4" transform="translate(0 -10)"><circle cx="-31" cy="19" r=".7"/><circle cx="-26" cy="21.500" r=".7"/><circle cx="-21" cy="19.500" r=".7"/><circle cx="21" cy="20" r=".7"/><circle cx="26" cy="21.500" r=".7"/><circle cx="31" cy="19" r=".7"/></g></g>
<g transform="translate(0 -11) scale(1.08 1.12)"><path d="M-37 3C-31-10-14-10-8 6C-14 15-31 15-37 3ZM37 3C31-10 14-10 8 6C14 15 31 15 37 3Z" fill="#b97a68" opacity=".26" filter="url(#b1)"/>${eye(-22,'yEl',1)}${eye(22,'yEr',-1)}</g>
<g transform="translate(0 -8)"><path d="M-3-2C-4 8-5 16-5.500 22" stroke="#c18a76" stroke-width="2" fill="none" opacity=".3" filter="url(#b1)"/><path d="M1 0C1 10 1.500 17 .8 23" stroke="#fff" stroke-width="2.600" fill="none" opacity=".55" filter="url(#b1)"/><ellipse cx="0" cy="29" rx="6" ry="2" fill="#b0705c" opacity=".35" filter="url(#b1)"/><path d="M-4.300 27.200q1.300 1.400 2.600.5M4.300 27.200q-1.300 1.400-2.600.5" stroke="#a5644f" stroke-width="1" fill="none" stroke-linecap="round" opacity=".8"/></g>
<g transform="translate(0 -4.500)"><path d="M-13 39.500C-8 37.600-3.500 35.600 0 37.300C3.500 35.600 8 37.600 13 39.500C7 42 3 42 0 41.600C-3 42-7 42-13 39.500Z" fill="#c4707b"/><path d="M-13 39.500C-7 42.200-3 42.200 0 41.800C3 42.200 7 42.200 13 39.500C9 47.500 4 49.300 0 49.300S-9 47.500-13 39.500Z" fill="#de949b"/><path d="M-14 38.600C-8 42.300-3 42.300 0 41.700C3 42.300 8 42.300 14 38.600" stroke="#8a3f49" stroke-width="1.100" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-4.500 45.600q4.500 1.600 9 0" stroke="#fff" stroke-width="1.500" fill="none" opacity=".6" filter="url(#b1)"/><path d="M-6 53q6 2 12 0" stroke="#b0705c" stroke-width="1.600" fill="none" opacity=".35" filter="url(#b1)"/></g>
</g>
<!-- hair in front: every strand runs from the parting over the shoulder in one go -->
<g transform="${HEAD}">
<g transform="translate(7 5)" opacity=".32" filter="url(#b3)"><path d="${shape(Lo,Li)}${shape(Ro,Ri)}" fill="#2c1c3c"/></g>
<path d="${shape(Lo.slice(0,-1),Li.slice(0,-1))}" fill="url(#yHair)"/><path d="${shape(Ro.slice(0,-1),Ri.slice(0,-1))}" fill="url(#yHair)"/>
${lock(Lo,Li,120,{ph:0,ragged:.26})}${lock(Ro,Ri,110,{ph:2,dark:.12,ragged:.26})}
<g transform="translate(1 4)" opacity=".3" filter="url(#b3)" clip-path="url(#yFace)"><path d="${shape(BLo,BLi)}${shape(BRo,BRi)}" fill="#5b2f22"/></g>
<path d="${shape(BLo.slice(0,-1),BLi.slice(0,-1))}" fill="url(#yHair)"/><path d="${shape(BRo.slice(0,-1),BRi.slice(0,-1))}" fill="url(#yHair)"/>${lock(BLo,BLi,64,{w:1.300,op:.9,ragged:.35,wave:1.500})}${lock(BRo,BRi,54,{w:1.300,op:.9,ragged:.35,wave:1.500,ph:1})}
${lock([[12,-64],[4,-56],[-10,-46],[-24,-30],[-35,-10]],[[12,-60],[8,-51],[-3,-39],[-14,-24],[-24,-8]],16,{w:.600,op:.6,ragged:.6,wave:2})}${lock([[12,-64],[20,-55],[31,-42],[39,-24],[45,-6]],[[12,-60],[16,-50],[24,-37],[31,-22],[38,-6]],13,{w:.600,op:.6,ragged:.6,wave:2})}
<g clip-path="url(#yFace)"><path d="M12-66C2-60-16-50-34-26M12-66C22-60 34-46 44-22" stroke="#c79a6a" stroke-width="9" fill="none" opacity=".5" filter="url(#b3)"/></g>${lock([[14,-72],[8,-66],[-4,-60],[-18,-48]],[[10,-60],[5,-56],[-4,-49],[-13,-38]],14,{w:.900,op:.8,ragged:.6,wave:2})}${lock([[10,-72],[16,-66],[25,-59],[34,-47]],[[13,-60],[17,-55],[23,-47],[28,-37]],12,{w:.900,op:.8,ragged:.6,wave:2})}<path d="M12-92C11-82 11-72 12-63" stroke="#8d6b3c" stroke-width="5" fill="none" opacity=".35" filter="url(#b3)"/><path d="M12-90C11.500-82 11.500-74 12-67" stroke="#7a5a30" stroke-width=".9" fill="none" opacity=".55"/>
<path d="M-56-50C-46-70-28-80-12-82M22-81C38-76 52-64 58-46" stroke="#fffbea" stroke-width="8" fill="none" opacity=".5" filter="url(#b3)"/><path d="M-78 66C-82 96-74 128-62 150M80 62C82 88 76 112 68 134" stroke="#fffbea" stroke-width="7" fill="none" opacity=".32" filter="url(#b3)"/>
<path d="M-60 30C-62 44-66 56-72 66M60 30C62 44 66 56 72 66" stroke="#5a3f20" stroke-width="9" fill="none" opacity=".4" filter="url(#b3)"/>
<!-- headset with cat ears -->
<path d="M-46-80C-50-100-51-114-50-122Q-49-126-45.500-123C-34-114-24-104-17-95ZM46-80C50-100 51-114 50-122Q49-126 45.500-123C34-114 24-104 17-95Z" fill="#37323f"/><path d="M-42-89L-45-112L-26-97ZM42-89L45-112L26-97Z" fill="#dd9db4" opacity=".9" filter="url(#b1)"/>
<path d="M-65 0C-76-126 76-126 65 0" fill="none" stroke="#231f2b" stroke-width="8.500"/><path d="M-65-1C-76-125 76-125 65-1" fill="none" stroke="#4d485a" stroke-width="5"/><path d="M-58-52C-44-102 28-110 50-70" fill="none" stroke="#d6d1e2" stroke-width="1.600" opacity=".7" filter="url(#b1)"/>
${cup(1)}${cup(-1)}
<path d="M-68 26C-64 44-50 50-33 46" fill="none" stroke="#231f2b" stroke-width="3" stroke-linecap="round"/><ellipse cx="-30" cy="45" rx="6" ry="4.500" fill="url(#cup)" transform="rotate(-12 -30 45)"/><circle cx="-64" cy="36" r="1.500" fill="#94e4c5"/>
</g>
</g>
</g>
`;
module.exports={defs:defs.replace('BODY',BODY).replace('LEGA',LEG).replace('LEGB',LEG2),svg};
