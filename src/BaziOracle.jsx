import { useState, useEffect, useRef } from "react";

// ─── FONTS ────────────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600&family=Lora:ital,wght@0,400;0,500;1,400&display=swap";
document.head.appendChild(fontLink);

// ─── DATA ─────────────────────────────────────────────────────────────────────
const STEMS = ["Jia","Yi","Bing","Ding","Wu","Ji","Geng","Xin","Ren","Gui"];
const BRANCHES = ["Zi","Chou","Yin","Mao","Chen","Si","Wu","Wei","Shen","You","Xu","Hai"];
const STEM_ELEMENTS = ["Wood","Wood","Fire","Fire","Earth","Earth","Metal","Metal","Water","Water"];
const BRANCH_ELEMENTS = ["Water","Earth","Wood","Wood","Earth","Fire","Fire","Earth","Metal","Metal","Earth","Water"];
const BRANCH_HIDDEN = {
  Zi:["Water"],Chou:["Earth","Water","Metal"],Yin:["Wood","Fire","Earth"],
  Mao:["Wood"],Chen:["Earth","Wood","Water"],Si:["Fire","Earth","Metal"],
  Wu:["Fire","Earth"],Wei:["Earth","Fire","Wood"],Shen:["Metal","Water","Earth"],
  You:["Metal"],Xu:["Earth","Metal","Fire"],Hai:["Water","Wood"]
};
const STEM_NAMES = {
  Jia:"Jiǎ Bois Yang",Yi:"Yǐ Bois Yin",Bing:"Bǐng Feu Yang",Ding:"Dīng Feu Yin",
  Wu:"Wù Terre Yang",Ji:"Jǐ Terre Yin",Geng:"Gēng Métal Yang",Xin:"Xīn Métal Yin",
  Ren:"Rén Eau Yang",Gui:"Guǐ Eau Yin"
};
const ELEMENT_COLORS = {Wood:"#4ade80",Fire:"#f87171",Earth:"#fbbf24",Metal:"#e2e8f0",Water:"#60a5fa"};
const ELEMENT_FR = {Wood:"Bois",Fire:"Feu",Earth:"Terre",Metal:"Métal",Water:"Eau"};
const ELEMENT_ICONS = {Wood:"🌿",Fire:"🔥",Earth:"🏔",Metal:"⚔️",Water:"💧"};

const ASTRES = [
  {name:"Soleil",icon:"☀️",domain:"Identité & force vitale",color:"#fbbf24"},
  {name:"Lune",icon:"🌙",domain:"Émotions & inconscient",color:"#c4b5fd"},
  {name:"Mars",icon:"♂",icon2:"⚡",domain:"Défis & action",color:"#f87171"},
  {name:"Vénus",icon:"♀",icon2:"💫",domain:"Relations & plaisir",color:"#f9a8d4"},
  {name:"Mercure",icon:"☿",icon2:"✦",domain:"Messages & adaptation",color:"#6ee7b7"},
  {name:"Jupiter",icon:"♃",icon2:"✧",domain:"Évolution & chance",color:"#93c5fd"},
];

const ASTRES_TABLE = {
  Soleil:{Wood:"Vision claire, nature douce",Fire:"Leadership ardent, charisme",Earth:"Identité ancrée, fiabilité",Metal:"Structure intérieure, précision",Water:"Identité fluide, adaptabilité"},
  Lune:{Wood:"Émotions douces, empathie profonde",Fire:"Sensibilité vive, intuition ardente",Earth:"Émotions stables, besoin de sécurité",Metal:"Monde intérieur structuré, retenu",Water:"Âme océanique, émotions profondes"},
  Mars:{Wood:"Défis créatifs, action inspirée",Fire:"Combativité, élan vital brûlant",Earth:"Obstacles de patience, ancrage",Metal:"Discipline tranchante, ruptures",Water:"Défis de fluidité, résistance douce"},
  Vénus:{Wood:"Amour en croissance, curiosité",Fire:"Passion ardente, intensité",Earth:"Relations stables et ancrées",Metal:"Amour exigeant, beauté formelle",Water:"Amour intuitif, fusion émotionnelle"},
  Mercure:{Wood:"Messages inspirés, créativité",Fire:"Communication brillante, clarté",Earth:"Mots concrets, pragmatisme",Metal:"Précision verbale, analyse",Water:"Intuition communicative, flux"},
  Jupiter:{Wood:"Expansion créative, floraison",Fire:"Évolution rapide, enthousiasme",Earth:"Croissance solide, abondance",Metal:"Succès structuré, récompense",Water:"Chance intuitive, profondeur"},
};

const MASTER_PERSONALITY = {
  Jia:"Vous êtes un arbre majestueux — ambitieux, droit et visionnaire. Votre force réside dans votre croissance constante.",
  Yi:"Souple comme une liane, vous vous adaptez sans vous briser. Votre sensibilité est votre plus grande force.",
  Bing:"Tel le soleil, vous illuminez tout autour de vous. Charismatique et généreux, vous êtes né pour inspirer.",
  Ding:"Flamme douce mais tenace, vous éclairez les cœurs. Votre intuition est votre boussole la plus fiable.",
  Wu:"Montagne immobile, vous incarnez la stabilité. Les autres s'appuient sur vous — et vous prospérez dans cette confiance.",
  Ji:"Terre fertile, vous nourrissez les autres avec discrétion et profondeur. Votre sagesse s'accumule en silence.",
  Geng:"Métal brut prêt à être forgé — vous avez la discipline et la détermination d'un guerrier. La transformation est votre chemin.",
  Xin:"Joyau raffiné, vous êtes doté d'un sens esthétique exceptionnel et d'une intelligence tranchante comme un diamant.",
  Ren:"Rivière puissante, vous avancez avec force et profondeur. Votre intelligence coule là où elle peut.",
  Gui:"Pluie fine qui nourrit en secret — votre sagesse opère dans l'invisible. Intuition et mystère sont vos alliés.",
};

// ─── BAZI CALC ────────────────────────────────────────────────────────────────
function getBaZi(year, month, day, hour) {
  const base = new Date(1900,0,31);
  const target = new Date(year, month-1, day);
  const days = Math.floor((target - base) / 86400000);
  const yearStem = STEMS[(year - 4) % 10];
  const yearBranch = BRANCHES[(year - 4) % 12];
  const monthStemIdx = (((year - 4) % 10) * 2 + month + 1) % 10;
  const monthBranchIdx = (month + 1) % 12;
  const dayStemIdx = (days + 0) % 10;
  const dayBranchIdx = (days + 0) % 12;
  const hourBranchIdx = Math.floor(((hour + 1) % 24) / 2) % 12;
  const hourStemIdx = (dayStemIdx % 5 * 2 + hourBranchIdx) % 10;
  return {
    year:{stem:yearStem, branch:yearBranch, stemEl:STEM_ELEMENTS[(year-4)%10], branchEl:BRANCH_ELEMENTS[(year-4)%12]},
    month:{stem:STEMS[monthStemIdx], branch:BRANCHES[monthBranchIdx], stemEl:STEM_ELEMENTS[monthStemIdx], branchEl:BRANCH_ELEMENTS[monthBranchIdx]},
    day:{stem:STEMS[dayStemIdx], branch:BRANCHES[dayBranchIdx], stemEl:STEM_ELEMENTS[dayStemIdx], branchEl:BRANCH_ELEMENTS[dayBranchIdx]},
    hour:{stem:STEMS[hourStemIdx], branch:BRANCHES[hourBranchIdx], stemEl:STEM_ELEMENTS[hourStemIdx], branchEl:BRANCH_ELEMENTS[hourBranchIdx]},
  };
}

function getElementScores(bazi) {
  const scores = {Wood:0,Fire:0,Earth:0,Metal:0,Water:0};
  const add = (el,w=1) => { if(el && scores[el]!==undefined) scores[el]+=w; };
  ["year","month","day","hour"].forEach(p=>{
    add(bazi[p].stemEl,1);
    add(bazi[p].branchEl,0.8);
    const hidden = BRANCH_HIDDEN[bazi[p].branch]||[];
    hidden.forEach(h=>add(h,0.3));
  });
  return scores;
}

function getMasterDay(bazi) { return bazi.day.stem; }

// ─── DA YUN — CYCLES DE CHANCE (10 ANS) ──────────────────────────────────────
const ELEMENT_FR_CYCLE = {Wood:"Bois",Fire:"Feu",Earth:"Terre",Metal:"Métal",Water:"Eau"};
const CYCLE_PREDICTIONS = {
  "Production (favorable)":{
    label:"Favorable",col:"#4ade80",bg:"rgba(74,222,128,0.1)",border:"rgba(74,222,128,0.3)",
    text:(el)=>`Période de croissance. ${ELEMENT_FR_CYCLE[el]} nourrit ton essence. Idéal pour les projets ambitieux.`
  },
  "Destruction (défavorable)":{
    label:"Défavorable",col:"#f87171",bg:"rgba(248,113,113,0.1)",border:"rgba(248,113,113,0.3)",
    text:(el)=>`Énergie de friction. ${ELEMENT_FR_CYCLE[el]} crée des turbulences. Avance avec discernement.`
  },
  "Soutien mutuel":{
    label:"Harmonie",col:"#c4b5fd",bg:"rgba(196,181,253,0.1)",border:"rgba(196,181,253,0.3)",
    text:(el)=>`Harmonie totale. ${ELEMENT_FR_CYCLE[el]} renforce ton être profond. Santé, clarté, confiance.`
  },
  "Neutre":{
    label:"Neutre",col:"#94a3b8",bg:"rgba(148,163,184,0.08)",border:"rgba(148,163,184,0.2)",
    text:(el)=>`Influence modérée. ${ELEMENT_FR_CYCLE[el]} apporte des opportunités à saisir avec discernement.`
  }
};

function getCycleRelation(stemEl, dayMasterEl) {
  if(stemEl===dayMasterEl) return "Soutien mutuel";
  const prod={Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const dest={Wood:"Earth",Fire:"Metal",Earth:"Water",Metal:"Wood",Water:"Fire"};
  if(prod[stemEl]===dayMasterEl||prod[dayMasterEl]===stemEl) return "Production (favorable)";
  if(dest[stemEl]===dayMasterEl||dest[dayMasterEl]===stemEl) return "Destruction (défavorable)";
  return "Neutre";
}

function computeDaYun(bazi, birthYear, gender, startAge=3) {
  const yearStemIdx = STEMS.indexOf(bazi.year.stem);
  const isYang = yearStemIdx%2===0;
  const isDirect = (gender==="male"&&isYang)||(gender==="female"&&!isYang);
  const mStemIdx = STEMS.indexOf(bazi.month.stem);
  const mBranchIdx = BRANCHES.indexOf(bazi.month.branch);
  const dayMasterEl = STEM_ELEMENTS[STEMS.indexOf(bazi.day.stem)];
  const cycles = [];
  let ageStart = startAge;
  for(let i=1;i<=8;i++){
    const sIdx = isDirect ? (mStemIdx+i)%10 : ((mStemIdx-i)%10+10)%10;
    const bIdx = isDirect ? (mBranchIdx+i)%12 : ((mBranchIdx-i)%12+12)%12;
    const stem = STEMS[sIdx];
    const branch = BRANCHES[bIdx];
    const stemEl = STEM_ELEMENTS[sIdx];
    const branchEl = BRANCH_ELEMENTS[bIdx];
    const relation = getCycleRelation(stemEl, dayMasterEl);
    cycles.push({startAge:ageStart, endAge:ageStart+9, stem, branch, stemEl, branchEl, relation,
      prediction: CYCLE_PREDICTIONS[relation]?.text(stemEl)||""});
    ageStart+=10;
  }
  return {cycles, isDirect, startAge};
}

// ─── TIRAGE 6 ASTRES ─────────────────────────────────────────────────────────
function drawAstres(scores, masterStem) {
  const total = Object.values(scores).reduce((a,b)=>a+b,0);
  const elements = Object.keys(scores);
  const probs = {};
  elements.forEach(el => { probs[el] = 0.7*(scores[el]/total) + 0.3*0.2; });
  const pTotal = Object.values(probs).reduce((a,b)=>a+b,0);
  elements.forEach(el => probs[el] /= pTotal);

  const draw = {};
  ASTRES.forEach(astre => {
    let r = Math.random();
    let chosen = elements[elements.length-1];
    for(const el of elements) {
      r -= probs[el];
      if(r <= 0){ chosen=el; break; }
    }
    const masterEl = STEM_ELEMENTS[STEMS.indexOf(masterStem)];
    let relation = null;
    if(astre.name==="Soleil") {
      if(chosen===masterEl) relation="harmonie";
      else {
        const prod = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
        const dest = {Wood:"Earth",Fire:"Metal",Earth:"Water",Metal:"Wood",Water:"Fire"};
        if(prod[masterEl]===chosen||prod[chosen]===masterEl) relation="soutien";
        else if(dest[masterEl]===chosen||dest[chosen]===masterEl) relation="conflit intérieur";
        else relation="neutre";
      }
    }
    draw[astre.name] = {
      element:chosen,
      meaning: ASTRES_TABLE[astre.name]?.[chosen]||"Énergie singulière",
      relation
    };
  });
  return draw;
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function StarField() {
  const canvasRef = useRef(null);
  useEffect(()=>{
    const canvas = canvasRef.current;
    if(!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const stars = Array.from({length:120},()=>({
      x:Math.random()*canvas.width,y:Math.random()*canvas.height,
      r:Math.random()*1.5+0.2,
      o:Math.random()*0.7+0.3,
      sp:Math.random()*0.003+0.001,
      phase:Math.random()*Math.PI*2
    }));
    let frame=0, raf;
    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      stars.forEach(s=>{
        ctx.globalAlpha=s.o*(0.5+0.5*Math.sin(frame*s.sp+s.phase));
        ctx.fillStyle="#e2d9f3";
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();
      });
      ctx.globalAlpha=1;
      frame++;
      raf=requestAnimationFrame(draw);
    }
    draw();
    return ()=>cancelAnimationFrame(raf);
  },[]);
  return <canvas ref={canvasRef} style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}/>;
}

// ─── RADAR CHART ─────────────────────────────────────────────────────────────
function RadarChart({scores}) {
  const els = ["Wood","Fire","Earth","Metal","Water"];
  const max = Math.max(...Object.values(scores),1);
  const cx=100,cy=100,r=70;
  const pts = els.map((el,i)=>{
    const a = (i/5)*Math.PI*2 - Math.PI/2;
    const v = (scores[el]||0)/max;
    return [cx+r*v*Math.cos(a), cy+r*v*Math.sin(a)];
  });
  const gridPts = els.map((_,i)=>{
    const a=(i/5)*Math.PI*2-Math.PI/2;
    return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
  });
  const polyPts = pts.map(p=>p.join(",")).join(" ");
  const gridPolyPts = gridPts.map(p=>p.join(",")).join(" ");
  return (
    <svg viewBox="0 0 200 200" style={{width:"100%",maxWidth:220,margin:"0 auto",display:"block"}}>
      {[0.25,0.5,0.75,1].map(s=>{
        const gp=els.map((_,i)=>{const a=(i/5)*Math.PI*2-Math.PI/2;return `${cx+r*s*Math.cos(a)},${cy+r*s*Math.sin(a)}`;}).join(" ");
        return <polygon key={s} points={gp} fill="none" stroke="rgba(180,140,255,0.15)" strokeWidth="0.8"/>;
      })}
      {gridPts.map((p,i)=><line key={i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke="rgba(180,140,255,0.2)" strokeWidth="0.8"/>)}
      <polygon points={polyPts} fill="rgba(150,100,255,0.25)" stroke="rgba(200,150,255,0.8)" strokeWidth="1.5"/>
      {pts.map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="3" fill={ELEMENT_COLORS[els[i]]}/>)}
      {gridPts.map((p,i)=>{
        const el=els[i]; const a=(i/5)*Math.PI*2-Math.PI/2;
        const lx=cx+(r+16)*Math.cos(a), ly=cy+(r+16)*Math.sin(a);
        return <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill={ELEMENT_COLORS[el]}>{ELEMENT_ICONS[el]}</text>;
      })}
    </svg>
  );
}

// ─── PILLAR CARD ─────────────────────────────────────────────────────────────
function PillarCard({label,pillar,glow}) {
  const col = ELEMENT_COLORS[pillar.stemEl]||"#a78bfa";
  return (
    <div style={{
      background:"rgba(15,5,35,0.85)",border:`1px solid ${col}33`,borderRadius:12,
      padding:"14px 10px",textAlign:"center",minWidth:72,flex:1,
      boxShadow:`0 0 18px ${col}22`,position:"relative",overflow:"hidden"
    }}>
      <div style={{fontSize:9,letterSpacing:3,color:"rgba(180,150,255,0.5)",textTransform:"uppercase",marginBottom:6,fontFamily:"Cinzel,serif"}}>{label}</div>
      <div style={{fontSize:13,fontFamily:"Cinzel,serif",color:col,fontWeight:600,marginBottom:2}}>{pillar.stem}</div>
      <div style={{fontSize:10,color:"rgba(200,180,255,0.5)",marginBottom:8}}>{STEM_NAMES[pillar.stem]?.split(" ").slice(1).join(" ")||""}</div>
      <div style={{width:1,height:20,background:`linear-gradient(to bottom,${col}44,transparent)`,margin:"0 auto 8px"}}/>
      <div style={{fontSize:13,fontFamily:"Cinzel,serif",color:"rgba(200,190,255,0.8)",fontWeight:600,marginBottom:2}}>{pillar.branch}</div>
      <div style={{fontSize:9,color:ELEMENT_COLORS[pillar.branchEl],marginTop:2}}>{ELEMENT_ICONS[pillar.branchEl]} {ELEMENT_FR[pillar.branchEl]}</div>
    </div>
  );
}

// ─── ASTRE CARD ──────────────────────────────────────────────────────────────
function AstreCard({astre,data,delay}) {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{setTimeout(()=>setVisible(true),delay);},[delay]);
  const col = astre.color;
  const elCol = ELEMENT_COLORS[data.element];
  return (
    <div style={{
      opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(20px)",
      transition:"all 0.6s cubic-bezier(0.23,1,0.32,1)",
      background:"rgba(10,3,25,0.9)",border:`1px solid ${col}44`,borderRadius:14,
      padding:"16px 14px",display:"flex",gap:12,alignItems:"flex-start",
      boxShadow:`0 4px 24px ${col}18`
    }}>
      <div style={{fontSize:22,minWidth:32,textAlign:"center",paddingTop:2}}>{astre.icon}</div>
      <div style={{flex:1}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
          <span style={{fontFamily:"Cinzel,serif",fontSize:13,color:col,fontWeight:600}}>{astre.name}</span>
          <span style={{fontSize:10,color:elCol,background:`${elCol}18`,borderRadius:20,padding:"2px 8px",fontFamily:"Cinzel,serif"}}>
            {ELEMENT_ICONS[data.element]} {ELEMENT_FR[data.element]}
          </span>
        </div>
        <div style={{fontSize:10,color:"rgba(180,160,220,0.5)",marginBottom:6,fontStyle:"italic"}}>{astre.domain}</div>
        <div style={{fontSize:12,color:"rgba(220,210,240,0.85)",lineHeight:1.5,fontFamily:"Lora,serif"}}>{data.meaning}</div>
        {data.relation && (
          <div style={{marginTop:8,fontSize:10,padding:"4px 10px",borderRadius:20,display:"inline-block",
            background: data.relation==="harmonie"?"rgba(74,222,128,0.12)":data.relation==="soutien"?"rgba(96,165,250,0.12)":"rgba(248,113,113,0.12)",
            color:data.relation==="harmonie"?"#4ade80":data.relation==="soutien"?"#60a5fa":"#f87171",
            border:`1px solid ${data.relation==="harmonie"?"#4ade8044":data.relation==="soutien"?"#60a5fa44":"#f8717144"}`
          }}>
            ✦ Relation Maître du Jour : {data.relation}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function BaziOracle() {
  const [screen,setScreen]=useState("home"); // home | form | result
  const [form,setForm]=useState({date:"",hour:"12",name:"",gender:"female"});
  const [result,setResult]=useState(null);
  const [tab,setTab]=useState("personnalite");
  const [astres,setAstres]=useState(null);
  const [loading,setLoading]=useState(false);
  const [aiInsight,setAiInsight]=useState("");
  const [aiLoading,setAiLoading]=useState(false);
  // Consultation
  const [consultDomain,setConsultDomain]=useState(null);
  const [consultQuestion,setConsultQuestion]=useState("");
  const [consultAnswer,setConsultAnswer]=useState("");
  const [consultLoading,setConsultLoading]=useState(false);

  const compute = () => {
    if(!form.date) return;
    const [y,m,d]=form.date.split("-").map(Number);
    const h=parseInt(form.hour)||12;
    const bazi=getBaZi(y,m,d,h);
    const scores=getElementScores(bazi);
    const master=getMasterDay(bazi);
    const draw=drawAstres(scores,master);
    const [y2,m2,d2]=[y,m,d];
    const dayun=computeDaYun(bazi,y2,form.gender||"female");
    setResult({bazi,scores,master,draw,dayun,birthYear:y,birthMonth:m,birthDay:d});
    setAstres(draw);
    setScreen("result");
  };

  const getAiInsight = async () => {
    if(!result||aiLoading) return;
    setAiLoading(true);
    setAiInsight("");
    try {
      const {bazi,scores,master}=result;
      const dominant=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
      const weakest=Object.entries(scores).sort((a,b)=>a[1]-b[1])[0][0];
      const prompt=`Tu es un oracle BaZi mystique et poétique. L'utilisateur ${form.name?"prénommé "+form.name+" ":""}a pour Maître du Jour : ${STEM_NAMES[master]||master}. Son élément dominant est ${ELEMENT_FR[dominant]} (excès) et son élément le plus faible est ${ELEMENT_FR[weakest]} (carence). Donne une lecture du destin en 3 courts paragraphes : 1) Nature profonde, 2) Défi principal, 3) Conseil pratique pour cette période. Style : mystique, poétique, bienveillant. Maximum 150 mots.`;
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})
      });
      const data=await res.json();
      const text=data.content?.find(b=>b.type==="text")?.text||"";
      setAiInsight(text);
    } catch(e){setAiInsight("L'oracle se recueille... réessaie dans un instant.");}
    setAiLoading(false);
  };

  const getConsultAnswer = async () => {
    if(!result||!consultDomain||!consultQuestion.trim()||consultLoading) return;
    setConsultLoading(true);
    setConsultAnswer("");
    try {
      const {bazi,scores,master}=result;
      const dominant=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
      const weakest=Object.entries(scores).sort((a,b)=>a[1]-b[1])[0][0];
      const prompt=`Tu es un oracle BaZi mystique, profond et bienveillant. 
Profil de l'utilisateur${form.name?" ("+form.name+")":""} :
- Maître du Jour : ${STEM_NAMES[master]||master}
- Élément dominant : ${ELEMENT_FR[dominant]}
- Élément en carence : ${ELEMENT_FR[weakest]}
- Domaine de la question : ${consultDomain.label}
- Question posée : "${consultQuestion}"

Réponds en 3 parties distinctes et courtes :
1. **Ce que tes éléments révèlent** sur cette question (2-3 phrases, ancré dans le BaZi)
2. **Le message de l'oracle** : une réponse directe, symbolique et poétique (2-3 phrases)
3. **L'action concrète** que tu conseilles maintenant (1-2 phrases pratiques)

Style : mystique, direct, sans jargon excessif. Maximum 180 mots au total.`;
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})
      });
      const data=await res.json();
      const text=data.content?.find(b=>b.type==="text")?.text||"";
      setConsultAnswer(text);
    } catch(e){setConsultAnswer("L'oracle se recueille… réessaie dans un instant.");}
    setConsultLoading(false);
  };

  // ── HOME ──
  if(screen==="home") return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 60% 0%,#1a0a3a 0%,#0a0318 60%,#000 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,position:"relative",overflow:"hidden",fontFamily:"Lora,serif"}}>
      <StarField/>
      {/* Decorative ring */}
      <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",border:"1px solid rgba(160,100,255,0.08)",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}/>
      <div style={{position:"absolute",width:350,height:350,borderRadius:"50%",border:"1px solid rgba(160,100,255,0.12)",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}/>
      <div style={{position:"relative",zIndex:1,textAlign:"center",maxWidth:480}}>
        <div style={{fontSize:44,marginBottom:8,filter:"drop-shadow(0 0 20px #fbbf2488)"}}>☯</div>
        <h1 style={{fontFamily:"Cinzel Decorative,serif",fontSize:28,fontWeight:900,color:"#e2d9f3",margin:"0 0 6px",letterSpacing:4,textShadow:"0 0 40px rgba(180,120,255,0.5)"}}>BAZI ORACLE</h1>
        <p style={{fontSize:11,letterSpacing:6,color:"rgba(180,140,255,0.5)",textTransform:"uppercase",marginBottom:32,fontFamily:"Cinzel,serif"}}>Les 4 piliers du destin</p>
        <div style={{width:60,height:1,background:"linear-gradient(to right,transparent,rgba(180,100,255,0.5),transparent)",margin:"0 auto 32px"}}/>
        <p style={{fontSize:16,color:"rgba(220,210,240,0.7)",lineHeight:1.8,marginBottom:40,fontStyle:"italic"}}>
          "Le ciel t'attend.<br/>Entre ta date de naissance."
        </p>
        <button onClick={()=>setScreen("form")} style={{
          background:"linear-gradient(135deg,rgba(120,60,200,0.4),rgba(60,20,120,0.6))",
          border:"1px solid rgba(180,100,255,0.5)",borderRadius:50,
          padding:"14px 40px",color:"#e2d9f3",fontSize:13,letterSpacing:3,
          fontFamily:"Cinzel,serif",cursor:"pointer",fontWeight:600,
          boxShadow:"0 0 30px rgba(140,60,255,0.3)",textTransform:"uppercase",
          transition:"all 0.3s"
        }}
        onMouseEnter={e=>{e.target.style.boxShadow="0 0 50px rgba(180,100,255,0.5)";e.target.style.borderColor="rgba(220,150,255,0.8)";}}
        onMouseLeave={e=>{e.target.style.boxShadow="0 0 30px rgba(140,60,255,0.3)";e.target.style.borderColor="rgba(180,100,255,0.5)";}}>
          Obtenir mon oracle
        </button>
        <div style={{display:"flex",gap:24,justifyContent:"center",marginTop:48}}>
          {["☀️ 6 Astres","⚡ 5 Éléments","✦ 4 Piliers"].map(t=>(
            <div key={t} style={{fontSize:10,color:"rgba(160,130,200,0.4)",letterSpacing:1,fontFamily:"Cinzel,serif"}}>{t}</div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── FORM ──
  if(screen==="form") return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 40% 0%,#130828 0%,#060112 60%,#000 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,position:"relative",overflow:"hidden",fontFamily:"Lora,serif"}}>
      <StarField/>
      <div style={{position:"relative",zIndex:1,width:"100%",maxWidth:400}}>
        <button onClick={()=>setScreen("home")} style={{background:"none",border:"none",color:"rgba(180,140,255,0.4)",fontSize:11,letterSpacing:2,cursor:"pointer",fontFamily:"Cinzel,serif",marginBottom:32,padding:0}}>← Retour</button>
        <h2 style={{fontFamily:"Cinzel Decorative,serif",fontSize:20,color:"#e2d9f3",marginBottom:6,letterSpacing:2}}>Ton portail</h2>
        <p style={{fontSize:13,color:"rgba(180,150,220,0.5)",marginBottom:32,fontStyle:"italic"}}>Ces données ouvrent ton mandala céleste</p>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {[
            {label:"Prénom (optionnel)",key:"name",type:"text",placeholder:"Comment t'appelle le ciel ?"},
            {label:"Date de naissance",key:"date",type:"date",placeholder:""},
            {label:"Heure de naissance",key:"hour",type:"number",placeholder:"12",min:0,max:23},
          ].map(f=>(            <div key={f.key}>
              <label style={{display:"block",fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.5)",textTransform:"uppercase",fontFamily:"Cinzel,serif",marginBottom:8}}>{f.label}</label>
              <input
                type={f.type} placeholder={f.placeholder} min={f.min} max={f.max}
                value={form[f.key]} onChange={e=>setForm(v=>({...v,[f.key]:e.target.value}))}
                style={{
                  width:"100%",background:"rgba(20,5,50,0.8)",border:"1px solid rgba(120,80,200,0.3)",
                  borderRadius:8,padding:"12px 16px",color:"#e2d9f3",fontSize:14,
                  outline:"none",fontFamily:"Lora,serif",boxSizing:"border-box",
                  colorScheme:"dark"
                }}
              />
            </div>
          ))}
          {/* Genre */}
          <div>
            <label style={{display:"block",fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.5)",textTransform:"uppercase",fontFamily:"Cinzel,serif",marginBottom:8}}>Énergie de naissance</label>
            <div style={{display:"flex",gap:8}}>
              {[{val:"female",label:"☽ Féminin"},{val:"male",label:"☉ Masculin"}].map(g=>(
                <button key={g.val} onClick={()=>setForm(v=>({...v,gender:g.val}))} style={{
                  flex:1,padding:"11px",borderRadius:8,border:`1px solid ${form.gender===g.val?"rgba(180,100,255,0.6)":"rgba(80,60,120,0.3)"}`,
                  background:form.gender===g.val?"rgba(120,50,220,0.3)":"rgba(20,5,50,0.4)",
                  color:form.gender===g.val?"#e2d9f3":"rgba(180,150,220,0.4)",
                  fontSize:12,fontFamily:"Cinzel,serif",cursor:"pointer",letterSpacing:1,transition:"all 0.2s"
                }}>{g.label}</button>
              ))}
            </div>
          </div>
          <button onClick={compute} disabled={!form.date} style={{
            marginTop:8,background:form.date?"linear-gradient(135deg,rgba(150,80,255,0.5),rgba(80,30,180,0.7))":"rgba(40,20,80,0.4)",
            border:`1px solid ${form.date?"rgba(180,100,255,0.6)":"rgba(80,60,120,0.3)"}`,borderRadius:50,
            padding:"14px",color:form.date?"#e2d9f3":"rgba(180,150,220,0.3)",fontSize:13,letterSpacing:3,
            fontFamily:"Cinzel,serif",cursor:form.date?"pointer":"not-allowed",fontWeight:600,
            textTransform:"uppercase",transition:"all 0.3s",
            boxShadow:form.date?"0 0 24px rgba(140,60,255,0.3)":"none"
          }}>
            Révéler mon destin
          </button>
        </div>
      </div>
    </div>
  );

  // ── RESULT ──
  if(!result) return null;
  const {bazi,scores,master,dayun}=result;
  const dominant=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
  const weakest=Object.entries(scores).sort((a,b)=>a[1]-b[1])[0][0];
  const TABS=["personnalite","elements","cycles","astres","consultation","destin"];
  const TAB_LABELS={"personnalite":"Piliers","elements":"Éléments","cycles":"Cycles","astres":"Astres","consultation":"Question","destin":"Oracle"};

  return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 50% 0%,#0e0525 0%,#050111 70%,#000 100%)",fontFamily:"Lora,serif",position:"relative",overflow:"hidden"}}>
      <StarField/>
      <div style={{position:"relative",zIndex:1,maxWidth:560,margin:"0 auto",padding:"24px 16px 60px"}}>

        {/* Header */}
        <div style={{textAlign:"center",paddingBottom:24,borderBottom:"1px solid rgba(120,80,200,0.2)",marginBottom:24}}>
          <div style={{fontSize:10,letterSpacing:4,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:6}}>ORACLE BAZI</div>
          {form.name && <div style={{fontFamily:"Cinzel Decorative,serif",fontSize:22,color:"#e2d9f3",marginBottom:4}}>{form.name}</div>}
          <div style={{fontSize:12,color:"rgba(180,150,220,0.5)",fontStyle:"italic"}}>Maître du Jour : <span style={{color:ELEMENT_COLORS[STEM_ELEMENTS[STEMS.indexOf(master)]]}}>{STEM_NAMES[master]||master}</span></div>
        </div>

        {/* 4 Piliers */}
        <div style={{marginBottom:24}}>
          <div style={{fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",textTransform:"uppercase",marginBottom:12,textAlign:"center"}}>Les 4 piliers</div>
          <div style={{display:"flex",gap:8}}>
            {["year","month","day","hour"].map((p,i)=>(
              <PillarCard key={p} label={["Année","Mois","Jour","Heure"][i]} pillar={bazi[p]}/>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{display:"flex",gap:4,marginBottom:20,background:"rgba(10,3,25,0.8)",borderRadius:50,padding:4,border:"1px solid rgba(100,60,180,0.2)",overflowX:"auto",scrollbarWidth:"none"}}>
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              flexShrink:0,padding:"8px 10px",borderRadius:50,border:"none",cursor:"pointer",fontSize:9,fontFamily:"Cinzel,serif",letterSpacing:1,
              background:tab===t?"linear-gradient(135deg,rgba(140,60,255,0.5),rgba(80,30,180,0.7))":"transparent",
              color:tab===t?"#e2d9f3":"rgba(180,150,220,0.4)",
              transition:"all 0.2s",whiteSpace:"nowrap"
            }}>{TAB_LABELS[t]}</button>
          ))}
        </div>

        {/* PERSONNALITÉ */}
        {tab==="personnalite" && (
          <div>
            <div style={{background:"rgba(10,3,30,0.9)",border:"1px solid rgba(120,80,200,0.2)",borderRadius:14,padding:20,marginBottom:16}}>
              <div style={{fontSize:11,letterSpacing:2,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:12}}>NATURE PROFONDE</div>
              <p style={{fontSize:14,color:"rgba(220,210,240,0.85)",lineHeight:1.8,fontStyle:"italic",margin:0}}>
                {MASTER_PERSONALITY[master]||"Une âme unique dont le destin s'écrit à chaque instant."}
              </p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                {label:"Élément dominant",val:`${ELEMENT_ICONS[dominant]} ${ELEMENT_FR[dominant]}`,sub:"Excès — force et risque",col:ELEMENT_COLORS[dominant]},
                {label:"Élément faible",val:`${ELEMENT_ICONS[weakest]} ${ELEMENT_FR[weakest]}`,sub:"Carence — à cultiver",col:ELEMENT_COLORS[weakest]},
                {label:"Pilier central",val:`${bazi.day.stem} ${bazi.day.branch}`,sub:"Ton essence",col:"#c4b5fd"},
                {label:"Pilier destin",val:`${bazi.year.stem} ${bazi.year.branch}`,sub:"Ta mission",col:"#93c5fd"},
              ].map(c=>(
                <div key={c.label} style={{background:"rgba(10,3,30,0.9)",border:`1px solid ${c.col}22`,borderRadius:12,padding:14}}>
                  <div style={{fontSize:9,letterSpacing:2,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:6}}>{c.label}</div>
                  <div style={{fontSize:15,fontFamily:"Cinzel,serif",color:c.col,fontWeight:600,marginBottom:3}}>{c.val}</div>
                  <div style={{fontSize:10,color:"rgba(160,140,200,0.45)",fontStyle:"italic"}}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5 ÉLÉMENTS */}
        {tab==="elements" && (()=>{
          const ELEMENT_ADVICE = {
            Wood:{
              excess:"Tu as un excès de Bois : énergie créatrice puissante, mais risque de dispersion. Apprends à finir ce que tu commences avant d'ouvrir de nouvelles pistes.",
              lack:"Tu manques de Bois : la croissance et l'initiative te coûtent. Conseil : intègre davantage de verdure dans ton quotidien, pratique une activité créatrice régulière (dessin, écriture, jardinage) et ose formuler tes projets à voix haute.",
              balanced:"Ton Bois est équilibré : tu avances avec mesure et créativité sans débordement."
            },
            Fire:{
              excess:"Tu as un excès de Feu : charisme et passion à revendre, mais attention à l'épuisement et à l'impatience. Cultive des moments de calme intentionnel.",
              lack:"Tu manques de Feu : l'enthousiasme et la visibilité te font parfois défaut. Conseil : expose-toi à la lumière naturelle chaque matin, porte des couleurs chaudes (rouge, orange), et pratique la prise de parole — même en petit groupe. Le Feu se nourrit d'action.",
              balanced:"Ton Feu est équilibré : tu rayonnes avec justesse, sans brûler ce qui t'entoure."
            },
            Earth:{
              excess:"Tu as un excès de Terre : grande stabilité, mais risque de rigidité ou d'overthinking. Accepte l'incertitude comme une alliée.",
              lack:"Tu manques de Terre : le sentiment d'ancrage et de sécurité intérieure est fragile. Conseil : crée des routines quotidiennes simples (repas à heures fixes, marche sans écran), travaille avec tes mains, et reviens régulièrement à l'essentiel — ton corps est ton ancre.",
              balanced:"Ta Terre est équilibrée : tu offres un soutien fiable sans te perdre dans les besoins des autres."
            },
            Metal:{
              excess:"Tu as un excès de Métal : exigence et rigueur sont tes forces, mais attention au perfectionnisme qui bloque. Autorise-toi l'imperfection.",
              lack:"Tu manques de Métal : la structure, la discipline et la capacité à dire non peuvent te faire défaut. Conseil : établis des priorités claires chaque semaine, pratique un art qui demande de la précision (musique, calligraphie, cuisine raffinée), et travaille tes limites — apprendre à refuser est un acte de puissance.",
              balanced:"Ton Métal est équilibré : tu structures sans étouffer, tu tranches sans blesser."
            },
            Water:{
              excess:"Tu as un excès d'Eau : profondeur et intuition hors du commun, mais risque de repli ou d'anxiété. Ancre-toi dans le concret régulièrement.",
              lack:"Tu manques d'Eau : la fluidité, l'adaptabilité et la profondeur introspective ont besoin d'être cultivées. Conseil : réserve du temps chaque semaine pour le silence et la réflexion, hydrate-toi davantage, explore la méditation ou l'écriture de journal — l'Eau se nourrit de l'intériorité.",
              balanced:"Ton Eau est équilibrée : tu navigues les émotions sans te noyer, avec sagesse et fluidité."
            }
          };
          const sortedEls = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
          const maxSc = Math.max(...Object.values(scores));
          const minSc = Math.min(...Object.values(scores));
          return (
            <div>
              <div style={{background:"rgba(10,3,30,0.9)",border:"1px solid rgba(120,80,200,0.2)",borderRadius:14,padding:20,marginBottom:16}}>
                <RadarChart scores={scores}/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {sortedEls.map(([el,sc])=>{
                  const pct=Math.round((sc/maxSc)*100);
                  const status=sc===maxSc?"Excès":sc===minSc?"Carence":"Équilibré";
                  const statusCol=status==="Excès"?"#f87171":status==="Carence"?"#60a5fa":"#4ade80";
                  const adviceKey=status==="Excès"?"excess":status==="Carence"?"lack":"balanced";
                  const advice=ELEMENT_ADVICE[el]?.[adviceKey]||"";
                  return (
                    <div key={el} style={{background:"rgba(10,3,30,0.9)",border:`1px solid ${status==="Carence"?"#60a5fa44":ELEMENT_COLORS[el]+"22"}`,borderRadius:12,padding:"14px 14px",
                      boxShadow:status==="Carence"?`0 0 16px rgba(96,165,250,0.08)`:"none"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                        <span style={{fontFamily:"Cinzel,serif",fontSize:12,color:ELEMENT_COLORS[el]}}>{ELEMENT_ICONS[el]} {ELEMENT_FR[el]}</span>
                        <span style={{fontSize:9,padding:"2px 8px",borderRadius:20,background:`${statusCol}18`,color:statusCol,border:`1px solid ${statusCol}33`}}>{status}</span>
                      </div>
                      <div style={{background:"rgba(255,255,255,0.05)",borderRadius:20,height:4,overflow:"hidden",marginBottom:10}}>
                        <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(to right,${ELEMENT_COLORS[el]}88,${ELEMENT_COLORS[el]})`,borderRadius:20}}/>
                      </div>
                      {/* Conseil */}
                      <div style={{
                        borderTop:`1px solid ${statusCol}22`,paddingTop:10,
                        display:"flex",gap:8,alignItems:"flex-start"
                      }}>
                        <span style={{fontSize:13,marginTop:1,flexShrink:0}}>{status==="Carence"?"💡":status==="Excès"?"⚠️":"✦"}</span>
                        <p style={{fontSize:12,color: status==="Carence"?"rgba(200,220,255,0.8)":status==="Excès"?"rgba(255,200,200,0.75)":"rgba(190,210,190,0.65)",lineHeight:1.65,margin:0,fontStyle:"italic"}}>{advice}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Conclusion globale */}
              <div style={{marginTop:16,background:"linear-gradient(135deg,rgba(15,5,40,0.95),rgba(8,2,25,0.95))",border:"1px solid rgba(180,120,255,0.2)",borderRadius:14,padding:"18px 16px"}}>
                <div style={{fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:12}}>✦ L'ENSEIGNEMENT DE TON CIEL</div>
                <p style={{fontSize:13,color:"rgba(220,210,240,0.8)",lineHeight:1.75,margin:"0 0 10px",fontStyle:"italic"}}>
                  Ton <span style={{color:ELEMENT_COLORS[dominant],fontStyle:"normal",fontWeight:600}}>{ELEMENT_FR[dominant]}</span> dominant est ta force naturelle — c'est là que tu excelles sans effort. Mais c'est ton <span style={{color:"#60a5fa",fontStyle:"normal",fontWeight:600}}>{ELEMENT_FR[weakest]}</span> en carence qui détient la clé de ta prochaine évolution.
                </p>
                <div style={{background:"rgba(96,165,250,0.08)",border:"1px solid rgba(96,165,250,0.2)",borderRadius:10,padding:"12px 14px"}}>
                  <p style={{fontSize:13,color:"rgba(200,220,255,0.85)",lineHeight:1.7,margin:0}}>
                    <span style={{fontFamily:"Cinzel,serif",fontSize:10,letterSpacing:1,color:"#60a5fa",display:"block",marginBottom:6}}>💡 CE QUE LE CIEL TE DEMANDE</span>
                    {ELEMENT_ADVICE[weakest]?.lack||"Cultive ton élément le plus faible pour révéler ton plein potentiel."}
                  </p>
                </div>
              </div>
            </div>
          );
        })()}

        {/* CYCLES DA YUN */}
        {tab==="cycles" && dayun && (
          <div>
            <div style={{background:"rgba(10,3,30,0.9)",border:"1px solid rgba(120,80,200,0.2)",borderRadius:14,padding:"14px 16px",marginBottom:16,display:"flex",gap:12,alignItems:"center"}}>
              <div style={{fontSize:22}}>◎</div>
              <div>
                <div style={{fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:3}}>DA YUN — CYCLES DE CHANCE</div>
                <p style={{fontSize:12,color:"rgba(180,160,220,0.55)",fontStyle:"italic",margin:0}}>
                  Ordre {dayun.isDirect?"direct ↗":"inverse ↙"} · Premier cycle à {dayun.startAge} ans
                </p>
              </div>
            </div>
            <div style={{position:"relative"}}>
              {/* Timeline line */}
              <div style={{position:"absolute",left:28,top:0,bottom:0,width:1,background:"linear-gradient(to bottom,rgba(140,80,255,0.3),rgba(140,80,255,0.05))",zIndex:0}}/>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {dayun.cycles.map((c,i)=>{
                  const cfg = CYCLE_PREDICTIONS[c.relation]||CYCLE_PREDICTIONS["Neutre"];
                  const stemEl = STEM_ELEMENTS[STEMS.indexOf(c.stem)];
                  const branchEl = BRANCH_ELEMENTS[BRANCHES.indexOf(c.branch)];
                  const now = new Date().getFullYear();
                  const birthY = result.birthYear||1990;
                  const currentAge = now - birthY;
                  const isCurrent = currentAge>=c.startAge && currentAge<=c.endAge;
                  return (
                    <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",position:"relative",zIndex:1}}>
                      {/* dot */}
                      <div style={{
                        width:14,height:14,borderRadius:"50%",flexShrink:0,marginTop:14,
                        background:isCurrent?cfg.col:"rgba(60,30,100,0.8)",
                        border:`2px solid ${cfg.col}`,
                        boxShadow:isCurrent?`0 0 12px ${cfg.col}`:"none",
                        marginLeft:22
                      }}/>
                      <div style={{
                        flex:1,background:"rgba(10,3,30,0.92)",
                        border:`1px solid ${isCurrent?cfg.col+"66":"rgba(80,50,140,0.25)"}`,
                        borderRadius:12,padding:"12px 14px",
                        boxShadow:isCurrent?`0 0 20px ${cfg.col}18`:"none"
                      }}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <span style={{fontFamily:"Cinzel,serif",fontSize:11,color:isCurrent?"#e2d9f3":"rgba(180,160,220,0.6)",fontWeight:600}}>
                              {c.startAge}–{c.endAge} ans
                            </span>
                            {isCurrent && <span style={{fontSize:8,letterSpacing:2,color:cfg.col,background:`${cfg.col}18`,padding:"2px 6px",borderRadius:10,fontFamily:"Cinzel,serif"}}>ACTUEL</span>}
                          </div>
                          <span style={{fontSize:9,padding:"2px 8px",borderRadius:20,background:cfg.bg,color:cfg.col,border:`1px solid ${cfg.border}`,fontFamily:"Cinzel,serif"}}>{cfg.label}</span>
                        </div>
                        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
                          <div style={{background:"rgba(30,10,70,0.8)",border:"1px solid rgba(100,70,180,0.3)",borderRadius:8,padding:"6px 10px",textAlign:"center"}}>
                            <div style={{fontFamily:"Cinzel,serif",fontSize:14,color:ELEMENT_COLORS[stemEl],fontWeight:700}}>{c.stem}</div>
                            <div style={{fontSize:8,color:"rgba(160,140,200,0.4)",marginTop:1}}>{ELEMENT_ICONS[stemEl]}</div>
                          </div>
                          <div style={{background:"rgba(30,10,70,0.8)",border:"1px solid rgba(100,70,180,0.3)",borderRadius:8,padding:"6px 10px",textAlign:"center"}}>
                            <div style={{fontFamily:"Cinzel,serif",fontSize:14,color:ELEMENT_COLORS[branchEl],fontWeight:700}}>{c.branch}</div>
                            <div style={{fontSize:8,color:"rgba(160,140,200,0.4)",marginTop:1}}>{ELEMENT_ICONS[branchEl]}</div>
                          </div>
                          <div style={{flex:1,fontSize:10,color:"rgba(180,160,220,0.45)",fontStyle:"italic",lineHeight:1.4}}>
                            {ELEMENT_FR[stemEl]} · {ELEMENT_FR[branchEl]}
                          </div>
                        </div>
                        <p style={{fontSize:12,color:"rgba(210,200,235,0.7)",lineHeight:1.6,margin:0,fontStyle:"italic"}}>{c.prediction}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 6 ASTRES */}
        {tab==="astres" && (
          <div>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:10,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:6}}>TIRAGE CÉLESTE</div>
              <p style={{fontSize:12,color:"rgba(160,140,200,0.5)",fontStyle:"italic",margin:0}}>Les astres révèlent leur message à travers tes éléments</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {ASTRES.map((a,i)=>(
                <AstreCard key={a.name} astre={a} data={astres[a.name]} delay={i*100}/>
              ))}
            </div>
            <button onClick={()=>setAstres(drawAstres(scores,master))} style={{
              marginTop:16,width:"100%",background:"rgba(80,30,180,0.2)",
              border:"1px solid rgba(140,80,255,0.3)",borderRadius:50,
              padding:"12px",color:"rgba(200,170,255,0.7)",fontSize:11,letterSpacing:3,
              fontFamily:"Cinzel,serif",cursor:"pointer",textTransform:"uppercase"
            }}>↺ Nouveau tirage</button>
          </div>
        )}

        {/* CONSULTATION */}
        {tab==="consultation" && (()=>{
          const DOMAINS = [
            {id:"ab",icon:"⚖️",label:"Décision A/B",color:"#fbbf24",desc:"Tu hésites entre deux voies",prompt:"prise de décision entre deux options"},
            {id:"wealth",icon:"💰",label:"Richesse & Business",color:"#4ade80",desc:"Finances, projets, abondance",prompt:"finances et succès en affaires"},
            {id:"career",icon:"💼",label:"Carrière & Vocation",color:"#60a5fa",desc:"Emploi, mission, évolution pro",prompt:"carrière et vocation professionnelle"},
            {id:"love",icon:"♀️",label:"Amour & Relations",color:"#f9a8d4",desc:"Liens, rencontres, famille",prompt:"amour et relations affectives"},
            {id:"hidden",icon:"🎲",label:"Ce qui est caché",color:"#c4b5fd",desc:"Révèle l'invisible autour de toi",prompt:"ce qui est caché ou non dit dans la situation"},
            {id:"exams",icon:"🎓",label:"Études & Examens",color:"#6ee7b7",desc:"Apprentissage, réussite scolaire",prompt:"études et réussite académique"},
            {id:"health",icon:"✨",label:"Énergie & Santé",color:"#f87171",desc:"Vitalité, équilibre, guérison",prompt:"énergie vitale et santé"},
            {id:"justice",icon:"⚡",label:"Justice & Conflits",color:"#e2e8f0",desc:"Litiges, droits, résolution",prompt:"conflits, justice et résolution de disputes"},
          ];
          return (
            <div>
              {/* Header */}
              <div style={{textAlign:"center",marginBottom:20}}>
                <div style={{fontSize:10,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:6}}>CONSULTATION ORACULAIRE</div>
                <p style={{fontSize:12,color:"rgba(160,140,200,0.5)",fontStyle:"italic",margin:0}}>Choisis ton domaine, pose ta question</p>
              </div>

              {/* Domain grid */}
              {!consultDomain ? (
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {DOMAINS.map(d=>(
                    <button key={d.id} onClick={()=>{setConsultDomain(d);setConsultAnswer("");setConsultQuestion("");}} style={{
                      background:`linear-gradient(135deg,rgba(10,3,30,0.95),rgba(20,8,50,0.9))`,
                      border:`1px solid ${d.color}33`,borderRadius:14,
                      padding:"20px 12px",cursor:"pointer",textAlign:"center",
                      boxShadow:`0 4px 20px ${d.color}0d`,
                      transition:"all 0.25s"
                    }}
                    onMouseEnter={e=>{e.currentTarget.style.border=`1px solid ${d.color}88`;e.currentTarget.style.boxShadow=`0 4px 28px ${d.color}28`;}}
                    onMouseLeave={e=>{e.currentTarget.style.border=`1px solid ${d.color}33`;e.currentTarget.style.boxShadow=`0 4px 20px ${d.color}0d`;}}>
                      <div style={{fontSize:26,marginBottom:8}}>{d.icon}</div>
                      <div style={{fontFamily:"Cinzel,serif",fontSize:11,color:d.color,fontWeight:600,marginBottom:4,lineHeight:1.3}}>{d.label}</div>
                      <div style={{fontSize:10,color:"rgba(160,140,200,0.4)",fontStyle:"italic",lineHeight:1.4}}>{d.desc}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div>
                  {/* Back + domain header */}
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                    <button onClick={()=>{setConsultDomain(null);setConsultAnswer("");setConsultQuestion("");}} style={{
                      background:"none",border:"1px solid rgba(120,80,200,0.3)",borderRadius:20,
                      padding:"5px 12px",color:"rgba(180,140,255,0.5)",fontSize:10,letterSpacing:1,
                      fontFamily:"Cinzel,serif",cursor:"pointer"
                    }}>← Retour</button>
                    <div style={{
                      display:"flex",alignItems:"center",gap:8,flex:1,
                      background:`${consultDomain.color}12`,border:`1px solid ${consultDomain.color}33`,
                      borderRadius:20,padding:"6px 14px"
                    }}>
                      <span style={{fontSize:16}}>{consultDomain.icon}</span>
                      <span style={{fontFamily:"Cinzel,serif",fontSize:11,color:consultDomain.color,fontWeight:600}}>{consultDomain.label}</span>
                    </div>
                  </div>

                  {/* Question input */}
                  <div style={{marginBottom:14}}>
                    <label style={{display:"block",fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:8,textTransform:"uppercase"}}>
                      Ta question pour l'oracle
                    </label>
                    <textarea
                      value={consultQuestion}
                      onChange={e=>setConsultQuestion(e.target.value)}
                      placeholder={`Ex : "${consultDomain.id==="ab"?"Dois-je accepter cette offre ou rester ?":consultDomain.id==="wealth"?"Mon projet va-t-il aboutir cette année ?":consultDomain.id==="love"?"Cette relation est-elle faite pour durer ?":"Quelle est la vérité que je dois voir dans cette situation ?"}"`}
                      rows={3}
                      style={{
                        width:"100%",background:"rgba(15,4,40,0.9)",border:`1px solid ${consultDomain.color}44`,
                        borderRadius:10,padding:"12px 14px",color:"#e2d9f3",fontSize:13,
                        outline:"none",fontFamily:"Lora,serif",resize:"none",boxSizing:"border-box",
                        lineHeight:1.6,colorScheme:"dark"
                      }}
                    />
                  </div>

                  {/* Submit */}
                  <button onClick={getConsultAnswer} disabled={!consultQuestion.trim()||consultLoading} style={{
                    width:"100%",padding:"13px",borderRadius:50,
                    background:consultQuestion.trim()&&!consultLoading
                      ?`linear-gradient(135deg,${consultDomain.color}44,${consultDomain.color}22)`
                      :"rgba(30,10,60,0.4)",
                    border:`1px solid ${consultQuestion.trim()&&!consultLoading?consultDomain.color+"66":"rgba(80,60,120,0.3)"}`,
                    color:consultQuestion.trim()&&!consultLoading?"#e2d9f3":"rgba(180,150,220,0.3)",
                    fontSize:11,letterSpacing:3,fontFamily:"Cinzel,serif",cursor:consultQuestion.trim()&&!consultLoading?"pointer":"not-allowed",
                    textTransform:"uppercase",transition:"all 0.3s",
                    boxShadow:consultQuestion.trim()&&!consultLoading?`0 0 20px ${consultDomain.color}22`:"none"
                  }}>
                    {consultLoading?"L'oracle consulte les astres…":"✦ Interroger l'oracle"}
                  </button>

                  {/* Loading */}
                  {consultLoading && (
                    <div style={{textAlign:"center",padding:"28px 0"}}>
                      <div style={{fontSize:30,animation:"spin 3s linear infinite",display:"inline-block",color:consultDomain.color}}>☯</div>
                      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
                      <p style={{fontSize:11,color:"rgba(180,150,220,0.45)",marginTop:12,fontStyle:"italic",letterSpacing:1}}>Lecture en cours…</p>
                    </div>
                  )}

                  {/* Answer */}
                  {consultAnswer && !consultLoading && (
                    <div style={{marginTop:16}}>
                      <div style={{
                        background:`linear-gradient(135deg,rgba(10,3,30,0.97),rgba(15,5,40,0.95))`,
                        border:`1px solid ${consultDomain.color}44`,borderRadius:14,
                        padding:"20px 16px",boxShadow:`0 0 30px ${consultDomain.color}14`
                      }}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,paddingBottom:12,borderBottom:`1px solid ${consultDomain.color}22`}}>
                          <span style={{fontSize:18}}>{consultDomain.icon}</span>
                          <div>
                            <div style={{fontSize:9,letterSpacing:3,color:consultDomain.color,fontFamily:"Cinzel,serif"}}>RÉPONSE DE L'ORACLE</div>
                            <div style={{fontSize:10,color:"rgba(160,140,200,0.4)",fontStyle:"italic",marginTop:1}}>{form.name||"Ton"} mandala céleste a parlé</div>
                          </div>
                        </div>
                        <div style={{whiteSpace:"pre-wrap",fontSize:13,color:"rgba(225,215,245,0.88)",lineHeight:1.8,fontFamily:"Lora,serif",fontStyle:"italic"}}>{consultAnswer}</div>
                      </div>
                      <button onClick={()=>{setConsultAnswer("");setConsultQuestion("");}} style={{
                        marginTop:10,width:"100%",background:"none",
                        border:"1px solid rgba(120,80,200,0.25)",borderRadius:50,
                        padding:"10px",color:"rgba(180,140,255,0.4)",fontSize:10,letterSpacing:2,
                        fontFamily:"Cinzel,serif",cursor:"pointer"
                      }}>↺ Poser une autre question</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* LECTURE IA */}
        {tab==="destin" && (
          <div>
            <div style={{background:"rgba(10,3,30,0.9)",border:"1px solid rgba(120,80,200,0.2)",borderRadius:14,padding:20,marginBottom:16}}>
              <div style={{fontSize:11,letterSpacing:2,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:12}}>LECTURE DU DESTIN</div>
              {!aiInsight && !aiLoading && (
                <div style={{textAlign:"center",padding:"20px 0"}}>
                  <p style={{fontSize:13,color:"rgba(180,160,220,0.5)",fontStyle:"italic",marginBottom:20}}>L'oracle attend ton invocation pour révéler ta lecture personnalisée.</p>
                  <button onClick={getAiInsight} style={{
                    background:"linear-gradient(135deg,rgba(180,100,255,0.3),rgba(100,30,220,0.5))",
                    border:"1px solid rgba(200,130,255,0.5)",borderRadius:50,
                    padding:"12px 28px",color:"#e2d9f3",fontSize:12,letterSpacing:3,
                    fontFamily:"Cinzel,serif",cursor:"pointer",textTransform:"uppercase"
                  }}>✦ Invoquer l'oracle</button>
                </div>
              )}
              {aiLoading && (
                <div style={{textAlign:"center",padding:"30px 0"}}>
                  <div style={{fontSize:28,animation:"spin 3s linear infinite",display:"inline-block"}}>☯</div>
                  <p style={{fontSize:12,color:"rgba(180,150,220,0.5)",marginTop:12,fontStyle:"italic"}}>L'oracle consulte les astres…</p>
                  <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
                </div>
              )}
              {aiInsight && (
                <div>
                  <div style={{whiteSpace:"pre-wrap",fontSize:14,color:"rgba(220,210,240,0.85)",lineHeight:1.8,fontStyle:"italic"}}>{aiInsight}</div>
                  <button onClick={getAiInsight} style={{marginTop:16,background:"none",border:"1px solid rgba(120,80,200,0.3)",borderRadius:50,padding:"8px 20px",color:"rgba(180,140,255,0.5)",fontSize:10,letterSpacing:2,fontFamily:"Cinzel,serif",cursor:"pointer"}}>↺ Nouvelle lecture</button>
                </div>
              )}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[
                {label:"Talents naturels",icon:"✦",text:`Tes éléments de ${ELEMENT_FR[dominant]} et ${ELEMENT_FR[Object.entries(scores).sort((a,b)=>b[1]-a[1])[1][0]]} te donnent une capacité naturelle à créer, construire et concrétiser.`},
                {label:"Défis à traverser",icon:"⚡",text:`La carence de ${ELEMENT_FR[weakest]} peut créer des zones d'ombre — cultive cet élément pour révéler ton plein potentiel.`},
                {label:"Prochain cycle",icon:"◎",text:"Observe les signes autour de toi — la transition entre deux cycles est souvent marquée par des rencontres significatives."},
              ].map(c=>(
                <div key={c.label} style={{background:"rgba(10,3,30,0.9)",border:"1px solid rgba(120,80,200,0.15)",borderRadius:12,padding:"14px 16px"}}>
                  <div style={{fontSize:9,letterSpacing:3,color:"rgba(180,140,255,0.4)",fontFamily:"Cinzel,serif",marginBottom:6}}>{c.icon} {c.label}</div>
                  <p style={{fontSize:13,color:"rgba(210,200,235,0.75)",lineHeight:1.7,margin:0,fontStyle:"italic"}}>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div style={{marginTop:32,textAlign:"center"}}>
          <button onClick={()=>setScreen("home")} style={{background:"none",border:"none",color:"rgba(140,110,180,0.3)",fontSize:10,letterSpacing:3,cursor:"pointer",fontFamily:"Cinzel,serif"}}>✦ BAZI ORACLE ✦</button>
        </div>
      </div>
    </div>
  );
}
