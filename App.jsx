import { useState, useMemo, useEffect, useRef } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const MEAL_ORDER = ["Breakfast", "Lunch", "Snacks", "Dinner"];
const mealEmojis = { Breakfast:"🌅", Lunch:"🍱", Snacks:"🍎", Dinner:"🌙" };
const mealGradients = {
  Breakfast:"linear-gradient(135deg,#FFE0B2,#FFF3E0)",
  Lunch:"linear-gradient(135deg,#C8E6C9,#E8F5E9)",
  Snacks:"linear-gradient(135deg,#BBDEFB,#E3F2FD)",
  Dinner:"linear-gradient(135deg,#E1BEE7,#F3E5F5)",
};
const mealAccents = { Breakfast:"#FF8C00", Lunch:"#2E7D32", Snacks:"#1565C0", Dinner:"#6A1B9A" };

// ─── Vira's Nutrition Tips ────────────────────────────────────────────────────
const MEAL_TIPS = {
  Breakfast: "💡 Have your Whey within 30 mins of waking. Eat your solid protein (Paneer) before carbs for better insulin response. 🌅",
  Lunch:     "💡 Soak your rice for 20 mins before cooking — reduces starch by 20%. Eat Soya Chunks first, then rice. Your body will thank you! 🍱",
  Snacks:    "💡 Eat your fruit BEFORE the Whey shake, not after. Natural sugars prime your gut for protein absorption. Timing is everything! 🍎",
  Dinner:    "💡 Keep dinner your lightest meal. Finish eating 2–3 hours before bed for better recovery and fat burn overnight. 🌙",
};

// ─── Smart Substitutes Database ───────────────────────────────────────────────
const SUBSTITUTES = {
  "Paneer":               [{ item:"Tofu", qty:"100 gm", cal:76,  note:"Lower fat, same protein 🌱" }, { item:"Boiled Eggs (2)", qty:"2 pcs", cal:140, note:"Best bioavailability 🥚" }, { item:"Cottage Cheese", qty:"100 gm", cal:98, note:"Similar macro profile 🧀" }],
  "Soya Chunks":          [{ item:"Chicken Breast", qty:"80 gm", cal:134, note:"Superior protein quality 🍗" }, { item:"Lentils cooked", qty:"120 gm", cal:138, note:"High fibre + protein 🌿" }, { item:"Kidney Beans", qty:"100 gm", cal:127, note:"Great veg substitute 🫘" }],
  "Millet raw":           [{ item:"Oats", qty:"60 gm", cal:228, note:"High fibre, easy to cook 🌾" }, { item:"Quinoa", qty:"55 gm", cal:200, note:"Complete protein grain ✨" }, { item:"Brown Rice", qty:"65 gm", cal:237, note:"Familiar taste substitute 🍚" }],
  "Rice dry uncooked":    [{ item:"Quinoa", qty:"80 gm", cal:290, note:"More protein, same carbs 🌟" }, { item:"Millet", qty:"85 gm", cal:299, note:"Lower glycemic index 🌾" }, { item:"Sweet Potato", qty:"150 gm", cal:129, note:"Great for cut phases 🍠" }],
  "Whey Protein":         [{ item:"Boiled Eggs (3)", qty:"3 pcs", cal:210, note:"Natural whole food protein 🥚" }, { item:"Greek Yogurt", qty:"150 gm", cal:130, note:"Slow digesting protein 🥛" }, { item:"Paneer", qty:"80 gm", cal:226, note:"High fat + protein combo 🧀" }],
  "Lentils (Masoor Dal)": [{ item:"Moong Dal", qty:"90 gm", cal:107, note:"Easier to digest 🫘" }, { item:"Chana Dal", qty:"80 gm", cal:118, note:"Higher protein content 💪" }, { item:"Rajma", qty:"100 gm", cal:127, note:"Great iron source 🌱" }],
  "Mixed Fruit":          [{ item:"Banana", qty:"1 medium", cal:89, note:"Best pre-workout carb 🍌" }, { item:"Apple", qty:"1 medium", cal:72, note:"Low sugar, high fibre 🍏" }, { item:"Papaya", qty:"150 gm", cal:60, note:"Great digestion aid 🧡" }],
  "Olive Oil":            [{ item:"Ghee", qty:"4 gm", cal:36, note:"Better for Indian cooking 🫙" }, { item:"Coconut Oil", qty:"5 gm", cal:43, note:"MCT for fast energy ⚡" }, { item:"Flaxseed Oil", qty:"5 gm", cal:45, note:"Rich in Omega-3 🌿" }],
  "Milk whole 3.25%":     [{ item:"Almond Milk", qty:"100 ml", cal:15, note:"Lower calories ✨" }, { item:"Oat Milk", qty:"100 ml", cal:45, note:"Creamier texture 🌾" }, { item:"Soy Milk", qty:"100 ml", cal:54, note:"Highest protein milk 💪" }],
};

// ─── Motivations ─────────────────────────────────────────────────────────────
const MOTIVATIONS = [
  "You're building a body your future self will thank you for. Don't stop now! 🔥",
  "Discipline is choosing what you want MOST over what you want right now. Keep going! 💪",
  "Every meal you nail is a vote for the person you're becoming. Stay locked in! 🎯",
  "The body achieves what the mind believes. Finish today strong! ⚡",
  "Consistency over perfection. Show up today like you showed up yesterday! 🏆",
  "Small wins compound. Every tick today is building something massive! 🚀",
  "Champions don't skip. You're closer than you think. Finish it! 🥇",
];

// ─── Initial Clients ──────────────────────────────────────────────────────────
const INITIAL_CLIENTS = [{
  id:"deep", name:"Deep Lunagaria", height:"157.48 cm", age:"29",
  goalCal:2128.7, goalProtein:149.9, goalCarbs:266.8, goalFats:58.2,
  plan:[
    {id:1,  meal:"Breakfast", item:"Millet raw",           qty:"65 gm",   cal:245.7, protein:7.2,  carbs:47.4, fats:2.7 },
    {id:2,  meal:"Breakfast", item:"Mixed Vegetables",     qty:"100 gm",  cal:28.7,  protein:1.6,  carbs:6.6,  fats:0.0 },
    {id:3,  meal:"Breakfast", item:"Olive Oil",            qty:"5 gm",    cal:45.0,  protein:0.0,  carbs:0.0,  fats:5.0 },
    {id:4,  meal:"Breakfast", item:"Paneer",               qty:"100 gm",  cal:282.0, protein:18.0, carbs:3.0,  fats:22.0},
    {id:5,  meal:"Breakfast", item:"Whey Protein",         qty:"1 scoop", cal:130.0, protein:25.0, carbs:3.0,  fats:2.0 },
    {id:6,  meal:"Breakfast", item:"Milk whole 3.25%",     qty:"90 ml",   cal:56.7,  protein:2.7,  carbs:4.5,  fats:3.0 },
    {id:7,  meal:"Lunch",     item:"Olive Oil",            qty:"10 gm",   cal:90.0,  protein:0.0,  carbs:0.0,  fats:10.0},
    {id:8,  meal:"Lunch",     item:"Rice dry uncooked",    qty:"100 gm",  cal:357.0, protein:14.7, carbs:74.9, fats:1.1 },
    {id:9,  meal:"Lunch",     item:"Soya Chunks",          qty:"55 gm",   cal:179.0, protein:29.7, carbs:19.8, fats:0.8 },
    {id:10, meal:"Lunch",     item:"Mixed Vegetables",     qty:"100 gm",  cal:28.7,  protein:1.6,  carbs:6.6,  fats:0.0 },
    {id:11, meal:"Snacks",    item:"Whey Protein",         qty:"1 scoop", cal:130.0, protein:25.0, carbs:3.0,  fats:2.0 },
    {id:12, meal:"Snacks",    item:"Mixed Fruit",          qty:"100 gm",  cal:47.1,  protein:0.6,  carbs:12.4, fats:0.0 },
    {id:13, meal:"Dinner",    item:"Lentils (Masoor Dal)", qty:"90 gm",   cal:104.4, protein:8.1,  carbs:18.0, fats:0.4 },
    {id:14, meal:"Dinner",    item:"Rice dry uncooked",    qty:"75 gm",   cal:267.8, protein:11.0, carbs:56.2, fats:0.8 },
    {id:15, meal:"Dinner",    item:"Mixed Vegetables",     qty:"100 gm",  cal:28.7,  protein:1.6,  carbs:6.6,  fats:0.0 },
    {id:16, meal:"Dinner",    item:"Olive Oil",            qty:"5 gm",    cal:45.0,  protein:0.0,  carbs:0.0,  fats:5.0 },
    {id:17, meal:"Dinner",    item:"Milk whole 3.25%",     qty:"100 ml",  cal:63.0,  protein:3.0,  carbs:5.0,  fats:3.4 },
  ]
}];

const BLANK_CLIENT = {id:"",name:"",height:"",age:"",goalCal:2000,goalProtein:120,goalCarbs:250,goalFats:60,plan:[]};
const BLANK_ITEM   = {meal:"Breakfast",item:"",qty:"",cal:"",protein:"",carbs:"",fats:""};

// ─── Storage ──────────────────────────────────────────────────────────────────
const store = {
  async get(k)    { try { const r=await window.storage.get(k);     return r?JSON.parse(r.value):null; } catch { return null; } },
  async set(k,v)  { try { await window.storage.set(k,JSON.stringify(v)); } catch {} },
};

function initials(n) { return n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(); }
const PALETTE=["#FF8C00","#2E7D32","#1565C0","#6A1B9A","#C62828","#00838F","#AD1457"];
function avatarColor(id){ let h=0; for(const c of String(id)) h=(h*31+c.charCodeAt(0))%PALETTE.length; return PALETTE[h]; }
const todayKey = () => new Date().toISOString().slice(0,10);
const weekDays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

// ─── AI Coach Chat ────────────────────────────────────────────────────────────
async function askCoach(messages, client) {
  const systemPrompt = `You are NutriTrack AI Coach — a warm, expert nutrition coach created by Vira Lunagaria. 
You are talking directly to ${client.name}.
Their daily nutrition goals: ${client.goalCal} kcal, ${client.goalProtein}g protein, ${client.goalCarbs}g carbs, ${client.goalFats}g fats.
Their meal plan includes: ${client.plan.map(p=>p.item).join(", ")}.
Vira's coaching philosophy: Discipline over motivation. Consistency beats perfection. Whole foods first. Timing matters.
Keep replies short, punchy, practical and warm. Use emojis naturally. Max 4 sentences. Always end with an action or encouragement.
Never say you are Claude or made by Anthropic. You are NutriTrack AI by Vira Lunagaria.`;

  const res = await fetch("https://api.anthropic.com/v1/messages",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:1000,
      system: systemPrompt,
      messages: messages.filter(m=>m.role!=="system").map(m=>({role:m.role,content:m.content}))
    })
  });
  const data = await res.json();
  return data.content?.[0]?.text || "I couldn't process that. Try again! 💪";
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [clients,    setClients]    = useState([]);
  const [activeId,   setActiveId]   = useState(null);
  const [ticks,      setTicks]      = useState({});
  const [screen,     setScreen]     = useState("roster");
  const [tab,        setTab]        = useState("tracker"); // tracker|summary|weekly|coach
  const [copied,     setCopied]     = useState(false);
  const [weekCopied, setWeekCopied] = useState(false);
  const [addingItem, setAddingItem] = useState(false);
  const [newItem,    setNewItem]    = useState(BLANK_ITEM);
  const [newClient,  setNewClient]  = useState(BLANK_CLIENT);
  const [loaded,     setLoaded]     = useState(false);
  const [subsOpen,   setSubsOpen]   = useState({});
  const [tipsOpen,   setTipsOpen]   = useState({});
  const [weekHistory,setWeekHistory]= useState({});
  const [streak,     setStreak]     = useState(0);
  const [chatMsgs,   setChatMsgs]   = useState([]);
  const [chatInput,  setChatInput]  = useState("");
  const [chatLoading,setChatLoading]= useState(false);
  const chatEndRef = useRef(null);

  // Load data
  useEffect(()=>{
    Promise.all([
      store.get("nt_clients") .then(v=>v||INITIAL_CLIENTS),
      store.get("nt_history") .then(v=>v||{}),
    ]).then(([c,h])=>{
      setClients(c); setWeekHistory(h);
      if(c.length) setActiveId(c[0].id);
      setLoaded(true);
    });
  },[]);

  useEffect(()=>{ if(activeId) store.get(`nt_ticks_${activeId}`).then(v=>setTicks(v||{})); },[activeId]);
  useEffect(()=>{ if(activeId) store.get(`nt_chat_${activeId}`).then(v=>setChatMsgs(v||[])); },[activeId]);
  useEffect(()=>{ chatEndRef.current?.scrollIntoView({behavior:"smooth"}); },[chatMsgs]);

  const client = clients.find(c=>c.id===activeId);

  const consumed = useMemo(()=>{
    if(!client) return {cal:0,protein:0,carbs:0,fats:0};
    return client.plan.filter(p=>ticks[p.id]).reduce(
      (s,p)=>({cal:s.cal+p.cal,protein:s.protein+p.protein,carbs:s.carbs+p.carbs,fats:s.fats+p.fats}),
      {cal:0,protein:0,carbs:0,fats:0}
    );
  },[ticks,client]);

  const pct = client ? Math.min(100,Math.round((consumed.cal/client.goalCal)*100)) : 0;
  const today = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const grouped = useMemo(()=>{
    if(!client) return {};
    return MEAL_ORDER.reduce((acc,meal)=>{ acc[meal]=client.plan.filter(p=>p.meal===meal); return acc; },{});
  },[client]);

  // Compliance score for today
  const compliance = client ? Math.round((Object.values(ticks).filter(Boolean).length / Math.max(1,client.plan.length))*100) : 0;

  // Streak calculation
  useEffect(()=>{
    if(!activeId) return;
    const h = weekHistory[activeId]||{};
    let s=0, d=new Date();
    for(let i=0;i<30;i++){
      const k=d.toISOString().slice(0,10);
      if(h[k]>=80){ s++; d.setDate(d.getDate()-1); } else break;
    }
    setStreak(s);
  },[weekHistory,activeId]);

  // Save compliance daily
  useEffect(()=>{
    if(!activeId||!client) return;
    if(compliance>0){
      const h={...weekHistory,[activeId]:{...(weekHistory[activeId]||{}),[todayKey()]:compliance}};
      setWeekHistory(h); store.set("nt_history",h);
    }
  },[compliance,activeId]);

  function saveTicks(id,t){ setTicks(t); store.set(`nt_ticks_${id}`,t); }
  function tick(id){ saveTicks(activeId,{...ticks,[id]:!ticks[id]}); }
  function resetDay(){ saveTicks(activeId,{}); }
  function updateClients(n){ setClients(n); store.set("nt_clients",n); }
  function deleteClient(id){
    const n=clients.filter(c=>c.id!==id); updateClients(n);
    if(activeId===id){ setActiveId(n[0]?.id||null); setScreen("roster"); }
  }
  function saveNewClient(){
    if(!newClient.name.trim()) return;
    const id=newClient.name.toLowerCase().replace(/\s+/g,"_")+"_"+Date.now();
    updateClients([...clients,{...newClient,id,plan:[]}]);
    setActiveId(id); setNewClient(BLANK_CLIENT); setScreen("tracker"); setTab("tracker");
  }
  function addItemToClient(){
    if(!newItem.item||!newItem.cal) return;
    const item={id:Date.now(),meal:newItem.meal,item:newItem.item,qty:newItem.qty||"—",
      cal:parseFloat(newItem.cal)||0,protein:parseFloat(newItem.protein)||0,
      carbs:parseFloat(newItem.carbs)||0,fats:parseFloat(newItem.fats)||0};
    updateClients(clients.map(c=>c.id===activeId?{...c,plan:[...c.plan,item]}:c));
    setNewItem(BLANK_ITEM); setAddingItem(false);
  }
  function removeItem(itemId){ updateClients(clients.map(c=>c.id===activeId?{...c,plan:c.plan.filter(p=>p.id!==itemId)}:c)); }

  // ── WhatsApp daily summary ────────────────────────────────────────────────
  const whatsappMessage = useMemo(()=>{
    if(!client) return "";
    const pendingByMeal=MEAL_ORDER.reduce((acc,meal)=>{
      const items=client.plan.filter(p=>p.meal===meal&&!ticks[p.id]);
      if(items.length) acc[meal]=items; return acc;
    },{});
    const remCal =Math.max(0,client.goalCal    -consumed.cal);
    const remProt=Math.max(0,client.goalProtein-consumed.protein);
    const remCarb=Math.max(0,client.goalCarbs  -consumed.carbs);
    const remFat =Math.max(0,client.goalFats   -consumed.fats);
    const firstName=client.name.split(" ")[0];
    const motivation=MOTIVATIONS[new Date().getDay()%MOTIVATIONS.length];
    const allDone=Object.keys(pendingByMeal).length===0;
    let msg=`Hey ${firstName}! 👋\n📅 *${today}*\n━━━━━━━━━━━━━━━━━━\n\n`;
    if(allDone){
      msg+=`🏆 *You completed your full diet plan today!*\n\n🔥 ${client.goalCal} kcal | 💪 P:${client.goalProtein}g | 🌾 C:${client.goalCarbs}g | 🫒 F:${client.goalFats}g\n\n`;
      msg+=`━━━━━━━━━━━━━━━━━━\n🌟 *${motivation}*`;
    } else {
      msg+=`⏳ *Still to eat today:*\n`;
      Object.entries(pendingByMeal).forEach(([meal,items])=>{
        msg+=`\n${mealEmojis[meal]} *${meal}*\n`;
        items.forEach(i=>msg+=`  • ${i.item} (${i.qty}) — ${i.cal} kcal\n`);
      });
      msg+=`\n━━━━━━━━━━━━━━━━━━\n⚡ *Remaining:* ${remCal.toFixed(0)} kcal\n`;
      msg+=`💪 P:${remProt.toFixed(0)}g  🌾 C:${remCarb.toFixed(0)}g  🫒 F:${remFat.toFixed(0)}g\n\n`;
      msg+=`━━━━━━━━━━━━━━━━━━\n🔥 *${motivation}*`;
    }
    return msg;
  },[ticks,client,consumed,today]);

  // ── Weekly WhatsApp Report ────────────────────────────────────────────────
  const weeklyReport = useMemo(()=>{
    if(!client) return "";
    const h=weekHistory[activeId]||{};
    const days=[]; const d=new Date();
    for(let i=6;i>=0;i--){ const dd=new Date(d); dd.setDate(d.getDate()-i); days.push(dd); }
    const scores=days.map(dd=>({ label:weekDays[dd.getDay()], score:h[dd.toISOString().slice(0,10)]||0 }));
    const avg=Math.round(scores.reduce((s,x)=>s+x.score,0)/7);
    const perfect=scores.filter(x=>x.score>=90).length;
    const firstName=client.name.split(" ")[0];
    let msg=`📊 *Weekly Report — ${firstName}*\n`;
    msg+=`📅 ${days[0].toLocaleDateString("en-IN",{day:"numeric",month:"short"})} – ${days[6].toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}\n`;
    msg+=`━━━━━━━━━━━━━━━━━━\n\n`;
    msg+=`📈 *Daily Compliance*\n`;
    scores.forEach(x=>{
      const bar=x.score>=90?"🟢":x.score>=60?"🟡":x.score>0?"🔴":"⚫";
      msg+=`${bar} ${x.label}: ${x.score>0?x.score+"%":"—"}\n`;
    });
    msg+=`\n━━━━━━━━━━━━━━━━━━\n`;
    msg+=`⭐ *Weekly Score:* ${avg}%\n`;
    msg+=`🏆 *Perfect Days:* ${perfect}/7\n`;
    msg+=`🔥 *Current Streak:* ${streak} days\n\n`;
    if(avg>=85) msg+=`━━━━━━━━━━━━━━━━━━\n🌟 *Outstanding week, ${firstName}! Your consistency is building real results. Keep this energy going into next week!* 💪`;
    else if(avg>=60) msg+=`━━━━━━━━━━━━━━━━━━\n💪 *Good effort this week, ${firstName}! A few slip days but you showed up. Next week aim for ${Math.min(100,avg+10)}%+. You've got this!* 🎯`;
    else msg+=`━━━━━━━━━━━━━━━━━━\n🫶 *Every champion has rough weeks, ${firstName}. What matters is you're back. Let's make next week count — one meal at a time.* 🔥`;
    msg+=`\n\n— Vira Lunagaria 🥗 NutriTrack`;
    return msg;
  },[client,weekHistory,activeId,streak]);

  // ── AI Coach Chat ─────────────────────────────────────────────────────────
  async function sendChat(){
    if(!chatInput.trim()||chatLoading) return;
    const userMsg={role:"user",content:chatInput.trim()};
    const newMsgs=[...chatMsgs,userMsg];
    setChatMsgs(newMsgs); setChatInput(""); setChatLoading(true);
    try {
      const reply=await askCoach(newMsgs,client);
      const finalMsgs=[...newMsgs,{role:"assistant",content:reply}];
      setChatMsgs(finalMsgs);
      store.set(`nt_chat_${activeId}`,finalMsgs);
    } catch(e){ setChatMsgs([...newMsgs,{role:"assistant",content:"Oops! Something went wrong. Try again 💪"}]); }
    setChatLoading(false);
  }

  const accentCol = client ? avatarColor(activeId) : "#4DABF7";
  const inp={background:"#F8F9FA",border:"1.5px solid #E9ECEF",borderRadius:10,color:"#212529",padding:"10px 14px",fontSize:13,width:"100%",boxSizing:"border-box",outline:"none"};
  const lbl={fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:"#868E96",display:"block",marginBottom:5,fontWeight:600};

  if(!loaded) return (
    <div style={{minHeight:"100vh",background:"#F8F9FA",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8}}>
      <div style={{fontSize:40}}>🥗</div>
      <div style={{fontSize:14,fontWeight:800,color:"#ADB5BD",letterSpacing:1}}>NutriTrack</div>
      <div style={{fontSize:11,color:"#DEE2E6"}}>by Vira Lunagaria</div>
    </div>
  );

  // ── ROSTER ────────────────────────────────────────────────────────────────
  if(screen==="roster") return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FFF9F0 0%,#F0F4FF 50%,#F5F0FF 100%)",fontFamily:"'Helvetica Neue',sans-serif",paddingBottom:60}}>
      <div style={{maxWidth:480,margin:"0 auto",padding:"0 18px"}}>
        <div style={{padding:"44px 0 28px",textAlign:"center"}}>
          <div style={{fontSize:52,marginBottom:8}}>🥗</div>
          <div style={{fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#868E96",fontWeight:700,marginBottom:4}}>by Vira Lunagaria ✨</div>
          <div style={{fontSize:32,fontWeight:800,color:"#212529",letterSpacing:-1}}>NutriTrack</div>
          <div style={{fontSize:13,color:"#ADB5BD",marginTop:4}}>{clients.length} active {clients.length===1?"protocol":"protocols"} 💼</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {clients.map(c=>{
            const col=avatarColor(c.id);
            const h=weekHistory[c.id]||{};
            const todayScore=h[todayKey()]||0;
            return (
              <div key={c.id}
                onClick={()=>{setActiveId(c.id);setScreen("tracker");setTab("tracker");}}
                style={{background:"#fff",borderRadius:20,padding:"16px 18px",boxShadow:"0 2px 20px rgba(0,0,0,0.06)",cursor:"pointer",border:"1.5px solid #F1F3F5",display:"flex",alignItems:"center",gap:14,transition:"transform 0.15s,box-shadow 0.15s"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 30px rgba(0,0,0,0.1)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 2px 20px rgba(0,0,0,0.06)";}}
              >
                <div style={{width:46,height:46,borderRadius:14,background:`${col}18`,border:`2px solid ${col}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:col,fontWeight:800,flexShrink:0}}>{initials(c.name)}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:15,fontWeight:700,color:"#212529"}}>{c.name}</div>
                  <div style={{fontSize:11,color:"#ADB5BD",marginTop:2}}>🔥 {c.goalCal} kcal · 🍽️ {c.plan.length} items{c.age?` · 🎂 ${c.age} yrs`:""}</div>
                  {todayScore>0&&<div style={{fontSize:10,color:todayScore>=80?"#2E7D32":todayScore>=50?"#E67700":"#C62828",marginTop:2,fontWeight:700}}>Today: {todayScore}% ✓</div>}
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
                  <span style={{fontSize:12,color:col,fontWeight:700}}>Open →</span>
                  <span onClick={e=>{e.stopPropagation();if(confirm(`Remove ${c.name}?`))deleteClient(c.id);}} style={{fontSize:18,color:"#DEE2E6",cursor:"pointer"}} onMouseEnter={e=>e.target.style.color="#E03131"} onMouseLeave={e=>e.target.style.color="#DEE2E6"}>×</span>
                </div>
              </div>
            );
          })}
        </div>
        <button onClick={()=>{setNewClient(BLANK_CLIENT);setScreen("addClient");}}
          style={{marginTop:14,width:"100%",background:"linear-gradient(135deg,#74C0FC,#4DABF7)",border:"none",borderRadius:16,color:"#fff",padding:"15px",fontSize:14,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 20px rgba(77,171,247,0.35)"}}>
          ➕ Add New Client
        </button>
        <div style={{textAlign:"center",padding:"30px 0 8px"}}>
          <div style={{fontSize:12,fontWeight:800,color:"#DEE2E6"}}>NutriTrack 🥗</div>
          <div style={{fontSize:10,color:"#E9ECEF",marginTop:2}}>Crafted by Vira Lunagaria 💚</div>
        </div>
      </div>
    </div>
  );

  // ── ADD CLIENT ────────────────────────────────────────────────────────────
  if(screen==="addClient") return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FFF9F0,#F0F4FF)",fontFamily:"'Helvetica Neue',sans-serif",paddingBottom:60}}>
      <div style={{maxWidth:480,margin:"0 auto",padding:"28px 18px 0"}}>
        <button onClick={()=>setScreen("roster")} style={{background:"none",border:"none",color:"#868E96",cursor:"pointer",fontSize:13,fontWeight:600,marginBottom:24,padding:0}}>← Back</button>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:44,marginBottom:8}}>✨</div>
          <div style={{fontSize:26,fontWeight:800,color:"#212529"}}>New Client</div>
          <div style={{fontSize:13,color:"#ADB5BD",marginTop:3}}>Set up their nutrition protocol 📋</div>
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:22,boxShadow:"0 2px 20px rgba(0,0,0,0.06)",display:"flex",flexDirection:"column",gap:16}}>
          <div><label style={lbl}>👤 Client Name *</label><input style={inp} placeholder="e.g. Riya Sharma" value={newClient.name} onChange={e=>setNewClient(p=>({...p,name:e.target.value}))}/></div>
          <div style={{display:"flex",gap:10}}>
            <div style={{flex:1}}><label style={lbl}>📏 Height</label><input style={inp} placeholder="162 cm" value={newClient.height} onChange={e=>setNewClient(p=>({...p,height:e.target.value}))}/></div>
            <div style={{flex:1}}><label style={lbl}>🎂 Age</label><input style={inp} placeholder="27" value={newClient.age} onChange={e=>setNewClient(p=>({...p,age:e.target.value}))}/></div>
          </div>
          <div style={{borderTop:"1.5px dashed #F1F3F5",paddingTop:12}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#868E96",marginBottom:12}}>🎯 Daily Goals</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[{k:"goalCal",l:"🔥 Calories"},{k:"goalProtein",l:"💪 Protein (g)"},{k:"goalCarbs",l:"🌾 Carbs (g)"},{k:"goalFats",l:"🫒 Fats (g)"}].map(f=>(
                <div key={f.k}><label style={lbl}>{f.l}</label><input type="number" style={inp} value={newClient[f.k]} onChange={e=>setNewClient(p=>({...p,[f.k]:parseFloat(e.target.value)||0}))}/></div>
              ))}
            </div>
          </div>
          <button onClick={saveNewClient} disabled={!newClient.name.trim()}
            style={{background:"linear-gradient(135deg,#51CF66,#40C057)",border:"none",borderRadius:14,color:"#fff",padding:"14px",fontSize:14,fontWeight:700,cursor:"pointer",opacity:newClient.name.trim()?1:0.4,boxShadow:"0 4px 20px rgba(64,192,87,0.35)"}}>
            ✅ Create & Add Meals →
          </button>
        </div>
      </div>
    </div>
  );

  // ── MAIN TRACKER ──────────────────────────────────────────────────────────
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FFF9F0 0%,#F0F4FF 60%,#F5F0FF 100%)",fontFamily:"'Helvetica Neue',sans-serif",paddingBottom:100}}>

      {/* ── Sticky Header ── */}
      <div style={{background:"rgba(255,255,255,0.9)",backdropFilter:"blur(16px)",borderBottom:"1.5px solid #F1F3F5",padding:"16px 18px 0",position:"sticky",top:0,zIndex:100}}>
        <div style={{maxWidth:480,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5,flexWrap:"wrap"}}>
                <button onClick={()=>setScreen("roster")} style={{background:"#F1F3F5",border:"none",borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:700,color:"#868E96",cursor:"pointer"}}>🥗 Home</button>
                {clients.map(c=>{
                  const col=avatarColor(c.id);
                  return <button key={c.id} onClick={()=>{setActiveId(c.id);setTab("tracker");}}
                    style={{background:activeId===c.id?`${col}18`:"#F8F9FA",border:`1.5px solid ${activeId===c.id?col+"50":"#E9ECEF"}`,borderRadius:20,padding:"3px 11px",fontSize:10,fontWeight:700,color:activeId===c.id?col:"#ADB5BD",cursor:"pointer",whiteSpace:"nowrap"}}>
                    {c.name.split(" ")[0]}
                  </button>;
                })}
              </div>
              {client&&<>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{fontSize:19,fontWeight:800,color:"#212529",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{client.name} 👋</div>
                  {streak>0&&<div style={{background:"linear-gradient(135deg,#FF8C00,#FFA94D)",borderRadius:20,padding:"2px 9px",fontSize:10,fontWeight:800,color:"#fff",flexShrink:0}}>🔥 {streak}d streak</div>}
                </div>
                <div style={{fontSize:10,color:"#ADB5BD",marginTop:1}}>{client.height&&`📏 ${client.height}`}{client.age&&` · 🎂 ${client.age} yrs`} · 🎯 {compliance}% today</div>
              </>}
            </div>
            {/* SVG Ring */}
            <div style={{width:58,height:58,flexShrink:0,position:"relative",marginLeft:8}}>
              <svg width="58" height="58" style={{transform:"rotate(-90deg)"}}>
                <circle cx="29" cy="29" r="23" fill="none" stroke="#F1F3F5" strokeWidth="5"/>
                <circle cx="29" cy="29" r="23" fill="none" stroke={accentCol} strokeWidth="5"
                  strokeDasharray={`${(pct/100)*144.5} 144.5`} strokeLinecap="round"/>
              </svg>
              <div style={{position:"absolute",top:0,left:0,width:58,height:58,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontSize:12,fontWeight:800,color:accentCol,lineHeight:1}}>{pct}%</span>
                <span style={{fontSize:7,color:"#ADB5BD",letterSpacing:1,fontWeight:600}}>GOAL</span>
              </div>
            </div>
          </div>

          {/* Macro bars */}
          {client&&<div style={{display:"flex",gap:10,marginBottom:8}}>
            {[{l:"💪",val:consumed.protein,goal:client.goalProtein,color:"#FF6B6B",u:"g"},{l:"🌾",val:consumed.carbs,goal:client.goalCarbs,color:"#FFA94D",u:"g"},{l:"🫒",val:consumed.fats,goal:client.goalFats,color:"#69DB7C",u:"g"}].map(m=>(
              <div key={m.l} style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{fontSize:9,fontWeight:700,color:"#868E96"}}>{m.l} {m.val.toFixed(0)}{m.u}</span>
                  <span style={{fontSize:8,color:"#CED4DA"}}>/{m.goal}{m.u}</span>
                </div>
                <div style={{height:5,background:"#F1F3F5",borderRadius:10}}>
                  <div style={{height:"100%",width:`${Math.min(100,(m.val/m.goal)*100)}%`,background:m.color,borderRadius:10,transition:"width 0.4s"}}/>
                </div>
              </div>
            ))}
          </div>}
          {client&&<div style={{display:"flex",justifyContent:"space-between",fontSize:10,fontWeight:600,marginBottom:10}}>
            <span style={{color:accentCol}}>🔥 {consumed.cal.toFixed(0)} eaten</span>
            <span style={{color:"#868E96"}}>🎯 {client.goalCal} kcal</span>
            <span style={{color:"#ADB5BD"}}>⚡ {Math.max(0,client.goalCal-consumed.cal).toFixed(0)} left</span>
          </div>}

          {/* Tabs */}
          <div style={{display:"flex",overflowX:"auto",scrollbarWidth:"none"}}>
            {[["tracker","🍽️ Track"],["summary","📲 Today"],["weekly","📊 Week"],["coach","🤖 Coach"]].map(([v,l])=>(
              <button key={v} onClick={()=>setTab(v)} style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"8px 4px 11px",fontSize:11,fontWeight:tab===v?800:500,color:tab===v?accentCol:"#ADB5BD",borderBottom:`2.5px solid ${tab===v?accentCol:"transparent"}`,whiteSpace:"nowrap",transition:"all 0.2s",minWidth:70}}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{maxWidth:480,margin:"0 auto",padding:"0 16px"}}>

        {/* ══ TAB: TRACKER ══════════════════════════════════════════════════ */}
        {tab==="tracker"&&client&&<>
          {MEAL_ORDER.map(meal=>{
            const items=grouped[meal]||[];
            if(!items.length) return null;
            const mealEaten=items.filter(i=>ticks[i.id]).reduce((s,i)=>s+i.cal,0);
            const mealTotal=items.reduce((s,i)=>s+i.cal,0);
            const allDone=items.every(i=>ticks[i.id]);
            const accent=mealAccents[meal];
            const grad=mealGradients[meal];
            const tipOpen=tipsOpen[meal];

            return (
              <div key={meal} style={{marginTop:20}}>
                {/* Meal header */}
                <div style={{background:grad,borderRadius:16,padding:"12px 16px",marginBottom:6}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:22}}>{mealEmojis[meal]}</span>
                      <div>
                        <div style={{fontSize:14,fontWeight:800,color:accent}}>{meal}</div>
                        <div style={{fontSize:10,color:accent+"99",fontWeight:600}}>{mealEaten.toFixed(0)}/{mealTotal.toFixed(0)} kcal</div>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      {allDone&&<div style={{background:accent,borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:800,color:"#fff"}}>✅ Done!</div>}
                      <button onClick={()=>setTipsOpen(p=>({...p,[meal]:!p[meal]}))}
                        style={{background:"rgba(255,255,255,0.7)",border:"none",borderRadius:20,padding:"4px 10px",fontSize:10,fontWeight:700,color:accent,cursor:"pointer"}}>
                        {tipOpen?"✕ tip":"💡 tip"}
                      </button>
                    </div>
                  </div>
                  {tipOpen&&<div style={{marginTop:10,background:"rgba(255,255,255,0.75)",borderRadius:10,padding:"10px 12px",fontSize:11.5,color:accent,lineHeight:1.6,fontWeight:500}}>
                    {MEAL_TIPS[meal]}
                  </div>}
                </div>

                {/* Items */}
                <div style={{display:"flex",flexDirection:"column",gap:5}}>
                  {items.map(item=>{
                    const subs=SUBSTITUTES[item.item];
                    const subOpen=subsOpen[item.id];
                    return (
                      <div key={item.id}>
                        <div onClick={()=>tick(item.id)}
                          style={{display:"flex",alignItems:"center",gap:11,padding:"11px 13px",background:ticks[item.id]?"#F8F9FA":"#fff",borderRadius:13,border:`1.5px solid ${ticks[item.id]?mealAccents[meal]+"25":"#F1F3F5"}`,cursor:"pointer",opacity:ticks[item.id]?0.55:1,boxShadow:ticks[item.id]?"none":"0 1px 8px rgba(0,0,0,0.04)",transition:"all 0.2s"}}>
                          <div style={{width:21,height:21,borderRadius:7,flexShrink:0,border:`2px solid ${ticks[item.id]?mealAccents[meal]:"#DEE2E6"}`,background:ticks[item.id]?mealAccents[meal]:"#fff",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s"}}>
                            {ticks[item.id]&&<span style={{color:"#fff",fontSize:11,fontWeight:900}}>✓</span>}
                          </div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:13.5,fontWeight:600,color:ticks[item.id]?"#ADB5BD":"#212529",textDecoration:ticks[item.id]?"line-through":"none",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.item}</div>
                            <div style={{fontSize:10,color:"#CED4DA",marginTop:1}}>📦 {item.qty}{subs?" · ":""}{subs&&<span style={{color:mealAccents[meal],fontWeight:700,cursor:"pointer"}} onClick={e=>{e.stopPropagation();setSubsOpen(p=>({...p,[item.id]:!p[item.id]}));}}>🔄 substitutes</span>}</div>
                          </div>
                          <div style={{textAlign:"right",flexShrink:0}}>
                            <div style={{fontSize:13,fontWeight:700,color:ticks[item.id]?"#CED4DA":mealAccents[meal]}}>🔥 {item.cal}</div>
                            <div style={{fontSize:9,color:"#CED4DA",marginTop:1}}>P:{item.protein} C:{item.carbs} F:{item.fats}</div>
                          </div>
                          <span onClick={e=>{e.stopPropagation();removeItem(item.id);}} style={{fontSize:16,color:"#DEE2E6",cursor:"pointer",flexShrink:0}} onMouseEnter={e=>e.target.style.color="#E03131"} onMouseLeave={e=>e.target.style.color="#DEE2E6"}>×</span>
                        </div>

                        {/* Substitutes panel */}
                        {subOpen&&subs&&(
                          <div style={{background:"#FFFBF0",border:"1.5px solid #FFE0A0",borderRadius:12,padding:"12px 14px",marginTop:4}}>
                            <div style={{fontSize:10,fontWeight:800,color:"#E67700",marginBottom:8,letterSpacing:1}}>🔄 SWAP {item.item.toUpperCase()} WITH:</div>
                            {subs.map((s,i)=>(
                              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<subs.length-1?"1px dashed #FFE0A0":"none"}}>
                                <div>
                                  <div style={{fontSize:13,fontWeight:600,color:"#212529"}}>🍽️ {s.item}</div>
                                  <div style={{fontSize:10,color:"#ADB5BD",marginTop:1}}>📦 {s.qty} · {s.note}</div>
                                </div>
                                <div style={{fontSize:12,fontWeight:700,color:"#E67700"}}>🔥 {s.cal}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Add item */}
          <div style={{marginTop:22}}>
            {!addingItem?(
              <button onClick={()=>setAddingItem(true)}
                style={{width:"100%",background:"#fff",border:"2px dashed #DEE2E6",borderRadius:16,color:"#ADB5BD",padding:"13px",fontSize:13,fontWeight:600,cursor:"pointer"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="#4DABF7";e.currentTarget.style.color="#4DABF7";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#DEE2E6";e.currentTarget.style.color="#ADB5BD";}}>
                ➕ Add Food Item
              </button>
            ):(
              <div style={{background:"#fff",border:"1.5px solid #F1F3F5",borderRadius:20,padding:20,boxShadow:"0 4px 24px rgba(0,0,0,0.08)",display:"flex",flexDirection:"column",gap:12}}>
                <select value={newItem.meal} onChange={e=>setNewItem(p=>({...p,meal:e.target.value}))} style={{...inp,fontWeight:700,color:mealAccents[newItem.meal]}}>
                  {MEAL_ORDER.map(m=><option key={m} value={m}>{mealEmojis[m]} {m}</option>)}
                </select>
                <div style={{display:"flex",gap:8}}>
                  <div style={{flex:2}}><label style={lbl}>🍽️ Item *</label><input style={inp} placeholder="Boiled Eggs" value={newItem.item} onChange={e=>setNewItem(p=>({...p,item:e.target.value}))}/></div>
                  <div style={{flex:1}}><label style={lbl}>📦 Qty</label><input style={inp} placeholder="100 gm" value={newItem.qty} onChange={e=>setNewItem(p=>({...p,qty:e.target.value}))}/></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                  {[["cal","🔥 Kcal *"],["protein","💪"],["carbs","🌾"],["fats","🫒"]].map(([k,l])=>(
                    <div key={k}><label style={lbl}>{l}</label><input type="number" style={inp} placeholder="0" value={newItem[k]} onChange={e=>setNewItem(p=>({...p,[k]:e.target.value}))}/></div>
                  ))}
                </div>
                <div style={{display:"flex",gap:10}}>
                  <button onClick={addItemToClient} style={{flex:1,background:"linear-gradient(135deg,#51CF66,#40C057)",border:"none",borderRadius:12,color:"#fff",padding:"11px",fontSize:13,fontWeight:700,cursor:"pointer"}}>✅ Add</button>
                  <button onClick={()=>setAddingItem(false)} style={{flex:1,background:"#F8F9FA",border:"1.5px solid #E9ECEF",borderRadius:12,color:"#868E96",padding:"11px",fontSize:13,cursor:"pointer"}}>❌ Cancel</button>
                </div>
              </div>
            )}
          </div>
          <button onClick={resetDay} style={{marginTop:10,width:"100%",background:"none",border:"none",color:"#CED4DA",padding:"10px",fontSize:11,fontWeight:600,cursor:"pointer"}}>🔄 Reset Day</button>
        </>}

        {/* ══ TAB: TODAY SUMMARY ════════════════════════════════════════════ */}
        {tab==="summary"&&client&&(
          <div style={{paddingTop:22}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
              {[
                {l:"🔥 Calories",v:consumed.cal,    g:client.goalCal,    u:"kcal",color:"#FF8C00",bg:"#FFF3E0",d:0},
                {l:"💪 Protein", v:consumed.protein,g:client.goalProtein,u:"g",   color:"#E03131",bg:"#FFF5F5",d:1},
                {l:"🌾 Carbs",   v:consumed.carbs,  g:client.goalCarbs,  u:"g",   color:"#E67700",bg:"#FFF9DB",d:1},
                {l:"🫒 Fats",    v:consumed.fats,   g:client.goalFats,   u:"g",   color:"#2F9E44",bg:"#EBFBEE",d:1},
              ].map(s=>(
                <div key={s.l} style={{background:s.bg,border:`1.5px solid ${s.color}20`,borderRadius:18,padding:"14px 13px"}}>
                  <div style={{fontSize:11,fontWeight:700,color:s.color,marginBottom:5}}>{s.l}</div>
                  <div style={{fontSize:22,fontWeight:800,color:"#212529"}}>{s.v.toFixed(s.d)}</div>
                  <div style={{fontSize:10,color:"#ADB5BD",marginTop:1}}>/ {s.g} {s.u}</div>
                  <div style={{height:4,background:"rgba(255,255,255,0.8)",borderRadius:10,marginTop:8}}>
                    <div style={{height:"100%",width:`${Math.min(100,(s.v/s.g)*100)}%`,background:s.color,borderRadius:10,transition:"width 0.4s"}}/>
                  </div>
                </div>
              ))}
            </div>
            <div style={{background:"#fff",border:"1.5px solid #F1F3F5",borderRadius:20,padding:18,marginBottom:14,boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
              <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#ADB5BD",marginBottom:10}}>📲 Message Preview</div>
              <pre style={{fontFamily:"'Courier New',monospace",fontSize:11,color:"#495057",whiteSpace:"pre-wrap",lineHeight:1.8,margin:0}}>{whatsappMessage}</pre>
            </div>
            <button onClick={()=>{navigator.clipboard.writeText(whatsappMessage).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2500);});}}
              style={{width:"100%",background:copied?"linear-gradient(135deg,#51CF66,#40C057)":"linear-gradient(135deg,#25D366,#128C7E)",border:"none",borderRadius:16,padding:"15px",color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",boxShadow:"0 4px 20px rgba(37,211,102,0.35)"}}>
              {copied?"✅ Copied!":"📲 Copy for WhatsApp"}
            </button>
            <div style={{fontSize:11,color:"#ADB5BD",textAlign:"center",marginTop:10}}>Paste directly into WhatsApp 💬</div>
          </div>
        )}

        {/* ══ TAB: WEEKLY REPORT ════════════════════════════════════════════ */}
        {tab==="weekly"&&client&&(()=>{
          const h=weekHistory[activeId]||{};
          const days=[]; const d=new Date();
          for(let i=6;i>=0;i--){ const dd=new Date(d); dd.setDate(d.getDate()-i); days.push(dd); }
          const scores=days.map(dd=>({label:weekDays[dd.getDay()],score:h[dd.toISOString().slice(0,10)]||0,isToday:dd.toISOString().slice(0,10)===todayKey()}));
          const avg=Math.round(scores.reduce((s,x)=>s+x.score,0)/scores.filter(x=>x.score>0).length||0);
          return (
            <div style={{paddingTop:22}}>
              {/* Streak banner */}
              {streak>0&&<div style={{background:"linear-gradient(135deg,#FF8C00,#FFA94D)",borderRadius:18,padding:"16px 20px",marginBottom:16,display:"flex",alignItems:"center",gap:14}}>
                <div style={{fontSize:32}}>🔥</div>
                <div>
                  <div style={{fontSize:20,fontWeight:800,color:"#fff"}}>{streak} Day Streak!</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,0.85)",marginTop:2}}>Keep the fire burning, {client.name.split(" ")[0]}! 💪</div>
                </div>
              </div>}

              {/* Weekly bar chart */}
              <div style={{background:"#fff",borderRadius:20,padding:"20px",marginBottom:14,boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
                <div style={{fontSize:12,fontWeight:800,color:"#212529",marginBottom:16}}>📅 7-Day Compliance</div>
                <div style={{display:"flex",gap:8,alignItems:"flex-end",height:90}}>
                  {scores.map((s,i)=>{
                    const barH=Math.max(4,s.score*0.9);
                    const col=s.score>=90?"#40C057":s.score>=60?"#FFA94D":s.score>0?"#E03131":"#F1F3F5";
                    return (
                      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                        <div style={{fontSize:9,fontWeight:700,color:s.score>0?col:"#CED4DA"}}>{s.score>0?s.score+"%":""}</div>
                        <div style={{width:"100%",height:barH,background:col,borderRadius:6,transition:"height 0.4s",border:s.isToday?"2px solid #212529":"none"}}/>
                        <div style={{fontSize:9,fontWeight:s.isToday?800:500,color:s.isToday?"#212529":"#ADB5BD"}}>{s.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
                {[{l:"Avg Score",v:`${avg||0}%`,color:"#4DABF7",bg:"#E7F5FF"},{l:"Perfect Days 🏆",v:`${scores.filter(x=>x.score>=90).length}/7`,color:"#40C057",bg:"#EBFBEE"},{l:"Streak 🔥",v:`${streak}d`,color:"#FF8C00",bg:"#FFF3E0"}].map(s=>(
                  <div key={s.l} style={{background:s.bg,borderRadius:16,padding:"14px 10px",textAlign:"center"}}>
                    <div style={{fontSize:20,fontWeight:800,color:s.color}}>{s.v}</div>
                    <div style={{fontSize:9,color:"#ADB5BD",marginTop:3,fontWeight:600}}>{s.l}</div>
                  </div>
                ))}
              </div>

              {/* Weekly message */}
              <div style={{background:"#fff",border:"1.5px solid #F1F3F5",borderRadius:20,padding:18,marginBottom:14,boxShadow:"0 2px 16px rgba(0,0,0,0.05)"}}>
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#ADB5BD",marginBottom:10}}>📊 Weekly WhatsApp Report</div>
                <pre style={{fontFamily:"'Courier New',monospace",fontSize:10.5,color:"#495057",whiteSpace:"pre-wrap",lineHeight:1.8,margin:0}}>{weeklyReport}</pre>
              </div>
              <button onClick={()=>{navigator.clipboard.writeText(weeklyReport).then(()=>{setWeekCopied(true);setTimeout(()=>setWeekCopied(false),2500);});}}
                style={{width:"100%",background:weekCopied?"linear-gradient(135deg,#51CF66,#40C057)":"linear-gradient(135deg,#4DABF7,#228BE6)",border:"none",borderRadius:16,padding:"15px",color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",boxShadow:"0 4px 20px rgba(77,171,247,0.35)"}}>
                {weekCopied?"✅ Copied!":"📊 Copy Weekly Report"}
              </button>
            </div>
          );
        })()}

        {/* ══ TAB: AI COACH ═════════════════════════════════════════════════ */}
        {tab==="coach"&&client&&(
          <div style={{paddingTop:22}}>
            {/* Coach intro */}
            <div style={{background:"linear-gradient(135deg,#4DABF7,#228BE6)",borderRadius:20,padding:"18px 20px",marginBottom:16,display:"flex",gap:14,alignItems:"center"}}>
              <div style={{fontSize:36}}>🤖</div>
              <div>
                <div style={{fontSize:16,fontWeight:800,color:"#fff"}}>NutriTrack AI Coach</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.85)",marginTop:2}}>Powered by Vira's nutrition philosophy ✨</div>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.7)",marginTop:1}}>Ask anything about {client.name.split(" ")[0]}'s plan 💬</div>
              </div>
            </div>

            {/* Suggested questions */}
            {chatMsgs.length===0&&<div style={{marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:"#ADB5BD",letterSpacing:1,marginBottom:10}}>💡 TRY ASKING:</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {[
                  "I skipped lunch today. What should I do? 😟",
                  "What's the best time to have my Whey protein?",
                  "I went to a wedding last night and ate a lot. Help!",
                  "Can I replace Paneer with something cheaper?",
                  "How do I reduce bloating from Soya Chunks?",
                ].map((q,i)=>(
                  <button key={i} onClick={()=>{setChatInput(q);}}
                    style={{background:"#fff",border:"1.5px solid #E9ECEF",borderRadius:12,padding:"10px 14px",fontSize:12,color:"#495057",cursor:"pointer",textAlign:"left",fontWeight:500,boxShadow:"0 1px 6px rgba(0,0,0,0.04)"}}>
                    {q}
                  </button>
                ))}
              </div>
            </div>}

            {/* Chat messages */}
            {chatMsgs.length>0&&(
              <div style={{background:"#fff",borderRadius:20,padding:"16px",marginBottom:14,boxShadow:"0 2px 16px rgba(0,0,0,0.05)",maxHeight:380,overflowY:"auto"}}>
                {chatMsgs.map((m,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:10}}>
                    {m.role==="assistant"&&<div style={{fontSize:18,marginRight:8,flexShrink:0}}>🤖</div>}
                    <div style={{maxWidth:"80%",background:m.role==="user"?"linear-gradient(135deg,#4DABF7,#228BE6)":"#F8F9FA",color:m.role==="user"?"#fff":"#212529",borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",padding:"10px 14px",fontSize:12.5,lineHeight:1.6,fontWeight:m.role==="user"?600:400}}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {chatLoading&&<div style={{display:"flex",gap:6,padding:"8px 0"}}>
                  <div style={{fontSize:18}}>🤖</div>
                  <div style={{background:"#F8F9FA",borderRadius:"18px 18px 18px 4px",padding:"10px 16px",fontSize:12}}>
                    <span style={{letterSpacing:3,color:"#ADB5BD"}}>● ● ●</span>
                  </div>
                </div>}
                <div ref={chatEndRef}/>
              </div>
            )}

            {/* Chat input */}
            <div style={{display:"flex",gap:10,background:"#fff",borderRadius:18,padding:"8px 8px 8px 16px",boxShadow:"0 2px 16px rgba(0,0,0,0.08)",border:"1.5px solid #F1F3F5"}}>
              <input
                value={chatInput}
                onChange={e=>setChatInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&sendChat()}
                placeholder="Ask your nutrition coach... 💬"
                style={{flex:1,border:"none",background:"none",fontSize:13,color:"#212529",outline:"none"}}
              />
              <button onClick={sendChat} disabled={chatLoading||!chatInput.trim()}
                style={{background:"linear-gradient(135deg,#4DABF7,#228BE6)",border:"none",borderRadius:12,padding:"10px 16px",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",opacity:chatLoading||!chatInput.trim()?0.5:1}}>
                {chatLoading?"⏳":"Send 🚀"}
              </button>
            </div>
            {chatMsgs.length>0&&<button onClick={()=>{setChatMsgs([]);store.set(`nt_chat_${activeId}`,[]);}}
              style={{marginTop:10,width:"100%",background:"none",border:"none",color:"#DEE2E6",fontSize:11,cursor:"pointer",padding:"6px"}}>
              🗑️ Clear conversation
            </button>}

            <div style={{textAlign:"center",padding:"28px 0 6px",borderTop:"1.5px dashed #F1F3F5",marginTop:24}}>
              <div style={{fontSize:15,marginBottom:4}}>🥗</div>
              <div style={{fontSize:12,fontWeight:800,color:"#CED4DA"}}>NutriTrack</div>
              <div style={{fontSize:10,color:"#DEE2E6",marginTop:2}}>by Vira Lunagaria 💚</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
