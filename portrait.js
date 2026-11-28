/* Mina's High School — human-proportion SVG people, without anime features.
   Browser-safe procedural characters: no external images, names or tracking. */
(function(){
'use strict';
const escapeText=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeHex(value,fallback){return /^#[0-9a-f]{6}$/i.test(String(value||''))?value:fallback;}
function realisticPerson(person,kind){
 const p=person||{},girl=p.gender!=='boy',adult=kind==='adult',chef=kind==='chef';
 const gs=kind==='gs',onCourt=gs||kind==='pe'||kind==='pink',pink=kind==='pink';
 const skin=safeHex(p.skin,'#c6a078'),hair=safeHex(p.hair,'#4c322b'),iris=safeHex(p.eyes,'#4688b2');
 const style=['highpony','down','bob','short'].includes(p.style)?p.style:(girl?'highpony':'short');
 const vest=pink?'#f2a0b6':'#41cbd0',blazer=adult?'#36465f':'#203b5c';
 const kitText=gs?'GS':onCourt?'PE':'';
 let svg='<svg class="teen-art lifelike-person" viewBox="0 0 140 300" role="img" aria-label="'+escapeText(p.name||'Student')+' in '+(onCourt?'netball kit':chef?'chef uniform':'school uniform')+'" xmlns="http://www.w3.org/2000/svg">';
 svg+='<ellipse cx="70" cy="291" rx="28" ry="5" fill="#2a4050" opacity=".16"/>';
 // Legs are almost half the height of the figure: teenage, not chibi.
 if(onCourt){
  svg+='<path d="M50 196 L90 196 L93 215 L47 215Z" fill="#233b58"/>';
  svg+='<path d="M57 213 L55 265 L67 265 L68 221 M82 213 L85 265 L73 265 L72 221" fill="'+skin+'" stroke="#9e745d" stroke-opacity=".19" stroke-width="1.4"/>';
  svg+='<path d="M55 254 L67 254 L67 282 L55 282Z M73 254 L85 254 L85 282 L73 282Z" fill="#f9fbff"/>';
 }else if(girl&&!adult&&!chef){
  svg+='<path d="M49 193 L91 193 L98 224 Q71 231 42 224Z" fill="#273c5e" stroke="#1c2e49" stroke-width="1.5"/>';
  svg+='<path d="M58 202 L54 222 M70 202 L70 225 M81 201 L87 222" stroke="#7892ac" stroke-opacity=".45" stroke-width="1.2"/>';
  svg+='<path d="M57 225 L55 284 L66 284 L67 225Z M76 225 L75 284 L86 284 L82 225Z" fill="#253247"/>';
 }else{
  svg+='<path d="M48 196 L92 196 L89 283 L76 283 L70 213 L64 283 L50 283Z" fill="#27384c" stroke="#182d40" stroke-width="1.2"/>';
  svg+='<path d="M71 212 L72 278" stroke="#7d8b98" stroke-opacity=".24"/>';
 }
 svg+='<path d="M53 280 L67 280 L69 289 Q57 295 46 291 L45 286Z M74 280 L88 280 L95 287 Q90 295 72 291Z" fill="#1f2936" stroke="#394450" stroke-width="1"/>';
 // Hair is behind the neck and shoulders.
 if(style==='highpony'){
  svg+='<path d="M89 51 Q104 39 107 52 Q111 64 104 82 Q111 105 102 130 Q91 136 93 121 Q100 105 96 89 Q99 72 89 63Z" fill="'+hair+'" stroke="#30242a" stroke-opacity=".3"/>';
  svg+='<path d="M94 58 Q105 78 101 102" stroke="#fff1d5" stroke-width="2.6" opacity=".19" fill="none"/>';
 }else if(style==='down'){
  svg+='<path d="M48 58 Q39 68 42 94 L38 160 Q50 172 58 158 L81 158 Q95 173 102 155 L95 80Z" fill="'+hair+'"/>';
 }else if(style==='bob'){
  svg+='<path d="M48 58 Q39 65 43 109 Q50 126 62 119 L86 119 Q101 127 98 104 L93 60Z" fill="'+hair+'"/>';
 }
 // Tailored school uniform, chef coat or team-coloured netball vest.
 if(onCourt){
  svg+='<path d="M48 121 Q70 113 92 121 L100 190 Q88 202 70 199 Q52 202 40 190Z" fill="'+vest+'" stroke="#277e96" stroke-opacity=".5" stroke-width="1.4"/>';
  svg+='<path d="M48 125 L38 185 L49 190 L58 148 M92 125 L103 185 L91 190 L82 148" fill="'+skin+'" stroke="#9d755c" stroke-opacity=".32" stroke-width="1"/>';
  svg+='<path d="M50 121 Q70 129 90 121" fill="none" stroke="#f1fbfe" stroke-width="5"/>';
  svg+='<rect x="61" y="150" width="18" height="24" rx="2" fill="#e9fbfc" opacity=".95"/><text x="70" y="166" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" fill="#175472">'+kitText+'</text>';
  svg+='<path d="M53 190 Q70 196 87 190" stroke="#dcf6f9" stroke-opacity=".65" fill="none" stroke-width="2"/>';
 }else{
  svg+='<path d="M46 118 Q70 106 94 118 L101 201 L39 201Z" fill="'+(chef?'#f4f7f8':blazer)+'" stroke="'+(chef?'#a4b2b9':'#1a2c44')+'" stroke-width="1.6"/>';
  svg+='<path d="M49 121 L34 186 L29 199 L43 204 L59 144 M91 121 L106 186 L111 199 L97 204 L81 144" fill="'+(chef?'#f4f7f8':blazer)+'" stroke="'+(chef?'#9cabb4':'#1d334e')+'" stroke-width="1.6"/>';
  svg+='<path d="M30 197 L40 200 L39 213 Q32 218 27 207Z M100 200 L110 197 L113 207 Q108 218 101 213Z" fill="'+skin+'"/>';
  if(chef){
   svg+='<path d="M58 115 L70 139 L82 115 M47 122 L59 144 M93 122 L81 144" stroke="#b3c9d0" stroke-width="2" fill="none"/><circle cx="75" cy="155" r="2.2" fill="#97aab7"/><circle cx="75" cy="171" r="2.2" fill="#97aab7"/>';
  }else{
   svg+='<path d="M60 114 L70 138 L80 114 L76 110 L64 110Z" fill="#fbfeff"/>';
   svg+='<path d="M67 121 L70 127 L73 121 L75 159 L70 168 L65 159Z" fill="#5b9ac0"/>';
   svg+='<path d="M46 119 L62 143 L54 151 L40 133Z M94 119 L78 143 L86 151 L100 133Z" fill="'+(adult?'#536982':'#315579')+'"/>';
   svg+='<path d="M62 143 L70 168 L78 143" fill="none" stroke="#142a42" stroke-opacity=".35" stroke-width="1.4"/>';
   svg+='<circle cx="78" cy="183" r="1.8" fill="#9aafc0"/>';
  }
 }
 // Neck and realistically proportioned face.
 svg+='<path d="M61 102 L59 122 Q70 130 81 122 L79 102Z" fill="'+skin+'"/>';
 svg+='<path d="M51 76 Q44 71 46 82 Q48 91 53 88 M89 76 Q96 71 94 82 Q92 91 87 88" fill="'+skin+'" stroke="#8b6755" stroke-opacity=".4" stroke-width="1.2"/>';
 svg+='<path d="M49 66 Q49 43 62 40 Q70 37 78 40 Q91 43 91 65 L89 87 Q87 100 79 107 Q70 113 61 107 Q53 100 51 86Z" fill="'+skin+'" stroke="#825c4c" stroke-opacity=".42" stroke-width="1.3"/>';
 svg+='<path d="M53 74 Q52 92 60 103 M87 74 Q88 92 80 103" fill="none" stroke="#633e3d" stroke-opacity=".11" stroke-width="2"/>';
 svg+='<path d="M51 87 Q55 91 61 90 M79 90 Q85 91 89 87" stroke="#d78679" stroke-opacity=".24" stroke-width="4.8" fill="none"/>';
 svg+='<path d="M54 68 Q59 65 64 68 M76 68 Q81 65 86 68" fill="none" stroke="'+hair+'" stroke-width="2.1" stroke-linecap="round"/>';
 // Small human-sized eyes with distinctly blue irises and real eyelash strokes.
 for(const x of [60,80]){
  svg+='<path d="M'+(x-6)+' 77 Q'+x+' 72 '+(x+6)+' 77 Q'+x+' 81 '+(x-6)+' 77Z" fill="#fffdf9" stroke="#6e5553" stroke-width=".9"/>';
  svg+='<ellipse cx="'+x+'" cy="77.2" rx="2.65" ry="3.35" fill="'+iris+'"/>';
  svg+='<circle cx="'+x+'" cy="77.6" r="1.35" fill="#233443"/><circle cx="'+(x-.9)+'" cy="76.1" r=".9" fill="#fff"/>';
  svg+='<path d="M'+(x-6)+' 76 Q'+x+' 72 '+(x+6)+' 76" fill="none" stroke="#322d30" stroke-width="1.45"/>';
  if(girl){
   svg+='<path d="M'+(x-5)+' 75 L'+(x-7.5)+' 72 M'+(x-5.8)+' 76 L'+(x-9)+' 74 M'+(x+5)+' 75 L'+(x+7.5)+' 72 M'+(x+5.8)+' 76 L'+(x+9)+' 74" fill="none" stroke="#302a2c" stroke-width="1.05" stroke-linecap="round"/>';
  }
 }
 svg+='<path d="M70 78 Q67 88 68 91 Q70 93 73 91" fill="none" stroke="#9a6c57" stroke-width="1.2" stroke-linecap="round"/>';
 svg+='<path d="M64 99 Q70 102 76 99" fill="none" stroke="#9b5458" stroke-width="1.6" stroke-linecap="round"/>';
 if(p.freckles){
  for(const xx of [54,57,60,63,77,80,83,86]){
   svg+='<circle cx="'+xx+'" cy="'+(xx<70?86+xx%3:86+xx%3)+'" r=".8" fill="#a56b57" opacity=".75"/>';
  }
 }
 // A swept fringe never covers the eyes; the ponytail remains visible.
 if(style==='short'){
  svg+='<path d="M49 69 Q46 38 64 36 Q88 28 93 62 Q82 49 72 51 Q61 53 49 69Z" fill="'+hair+'"/>';
 }else{
  svg+='<path d="M48 68 Q46 38 61 35 Q83 29 92 48 Q96 58 92 67 Q83 57 80 53 Q70 61 62 58 Q55 65 48 68Z" fill="'+hair+'"/>';
  svg+='<path d="M49 61 Q56 43 77 44 Q73 56 62 62 Q55 66 49 66Z" fill="'+hair+'"/>';
  svg+='<path d="M53 53 Q65 40 80 45" fill="none" stroke="#fff3e7" opacity=".18" stroke-width="2"/>';
 }
 if(chef)svg+='<path d="M47 50 Q39 36 52 31 Q56 20 70 26 Q82 20 88 31 Q100 36 93 50Z" fill="#fff" stroke="#bdc6cb" stroke-width="2"/><rect x="48" y="45" width="44" height="9" rx="2" fill="#f8fcff" stroke="#bdc6cb"/>';
 svg+='</svg>';
 return svg;
}
window.MinaRealisticAvatar=realisticPerson;
})();
