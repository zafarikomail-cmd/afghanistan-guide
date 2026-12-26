const link=p=>`province.html?name=${p.id}`;
document.querySelectorAll(".map").forEach(m=>m.innerHTML=PROVINCES.map(p=>`<a href="${link(p)}" style="grid-area:${p.y}/${p.x}" title="${p.n}">${p.n}</a>`).join(""));
const list=document.getElementById("list");
if(list)list.innerHTML="<ul class='cols'>"+PROVINCES.map(p=>`<li><a href="${link(p)}">${p.n}</a></li>`).join("")+"</ul>";
const box=document.getElementById("prov");
if(box){const p=PROVINCES.find(p=>p.id===new URLSearchParams(location.search).get("name"));
if(p){document.querySelector("h1").textContent=p.n;document.title=p.n+" | Afghanistan Guide";
box.innerHTML=`<table><tr><th>Capital</th><td>${p.c}</td></tr><tr><th>Region</th><td>${p.r}</td></tr><tr><th>Known for</th><td>${p.k}</td></tr></table><figure data-src="images/provinces/${p.id}.jpg" data-alt="${p.n}"><span>Add photo: images/provinces/${p.id}.jpg</span></figure><p><a href="provinces.html">See all provinces</a></p>`}
else box.innerHTML='<p>Choose a province from the <a href="provinces.html">provinces page</a>.</p>'}
document.querySelectorAll("figure[data-src]").forEach(f=>{const i=new Image();i.alt=f.dataset.alt;i.onload=()=>f.querySelector("span").replaceWith(i);i.src=f.dataset.src});
const topics=[["history","history ancient war taliban durrani"],["geography","geography mountain river climate wildlife travel"],["people","people language religion education health ethnic"],["culture","culture food clothes music poetry sport festival famous"],["government","government rights foreign"],["economy","economy money trade mineral farming"]];
const q=document.getElementById("q"),hits=document.getElementById("hits");
q.oninput=()=>{const v=q.value.trim().toLowerCase();hits.innerHTML=v.length<2?"":[...topics.filter(t=>t[1].includes(v)).map(t=>`<a href="${t[0]}.html">${t[0]}</a>`),...PROVINCES.filter(p=>(p.n+" "+p.c).toLowerCase().includes(v)).map(p=>`<a href="${link(p)}">${p.n}</a>`)].join("")||"No results"};
