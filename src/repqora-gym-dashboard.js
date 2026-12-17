/* REPQORA — Gym Performance Dashboard
   Visual-only layer. Reads existing rendered dashboard data and triggers existing app actions.
   Does not write to localStorage, Supabase, workout state, or user preferences. */
(() => {
  const STYLE_ID = "repqora-gym-dashboard-style";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      :root{
        --rq-gym-bg:#090a10;
        --rq-gym-panel:#11131d;
        --rq-gym-panel2:#171a27;
        --rq-gym-line:rgba(173,154,255,.15);
        --rq-gym-purple:#9b6cff;
        --rq-gym-violet:#7447ed;
        --rq-gym-lime:#c7f36b;
      }
      body{background:radial-gradient(ellipse at 78% -10%,rgba(124,76,237,.18),transparent 38rem),radial-gradient(ellipse at 2% 55%,rgba(199,243,107,.045),transparent 28rem),var(--rq-gym-bg)!important}
      .sidebar{background:rgba(13,14,23,.94)!important;border-color:var(--rq-gym-line)!important;backdrop-filter:blur(24px)}
      .brand span,.rq2-kicker,.eyebrow{color:var(--rq-gym-purple)!important}
      .nav-link.active{background:linear-gradient(100deg,rgba(155,108,255,.2),rgba(199,243,107,.055))!important;border-color:rgba(155,108,255,.25)!important;box-shadow:inset 3px 0 var(--rq-gym-purple),0 8px 26px rgba(116,71,237,.12)!important}
      .topbar{background:rgba(9,10,16,.82)!important;border-color:var(--rq-gym-line)!important;backdrop-filter:blur(24px)}
      #page-content .panel,#page-content .stat-card{background:linear-gradient(145deg,rgba(24,26,40,.96),rgba(15,17,27,.98))!important;border-color:var(--rq-gym-line)!important;box-shadow:0 12px 32px rgba(0,0,0,.16)}
      #page-content .stat-card strong{color:#f3efff}
      #page-content .stat-card i{color:var(--rq-gym-purple)}
      #page-content .btn-primary{background:linear-gradient(120deg,#8b5cf6,#6d42db)!important;border-color:transparent!important;box-shadow:0 7px 22px rgba(116,71,237,.23)}
      #page-content .btn-primary:hover{filter:brightness(1.12);transform:translateY(-2px)}
      #page-content .btn-quiet,#page-content .icon-btn{border-color:var(--rq-gym-line)}
      #page-content .rq2-hero{background:radial-gradient(ellipse at 80% 10%,rgba(155,108,255,.26),transparent 43%),linear-gradient(120deg,#171827,#10121c)!important;border-color:rgba(155,108,255,.3)!important}
      #page-content .rq2-hero h2 span{color:var(--rq-gym-lime)!important}
      #page-content .rq2-orbit{border-color:rgba(199,243,107,.38);background:radial-gradient(circle,rgba(199,243,107,.13),transparent 70%)}
      #page-content .rq2-orbit strong{color:var(--rq-gym-lime)}
      .rq-gym-widgets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:0 0 20px}
      .rq-gym-widget{position:relative;min-width:0;overflow:hidden;padding:17px 17px 15px;border:1px solid var(--rq-gym-line);border-radius:17px;background:linear-gradient(145deg,rgba(25,27,42,.98),rgba(14,16,25,.98));box-shadow:0 12px 30px rgba(0,0,0,.16);transition:transform .2s,border-color .2s,box-shadow .2s}
      .rq-gym-widget:hover{transform:translateY(-3px);border-color:rgba(155,108,255,.42);box-shadow:0 17px 34px rgba(0,0,0,.24)}
      .rq-gym-widget:after{content:"";position:absolute;width:110px;height:110px;right:-48px;top:-52px;border-radius:50%;background:var(--widget-glow,rgba(155,108,255,.14));filter:blur(2px);pointer-events:none}
      .rq-gym-widget-head{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#a6a4b7;font-size:10px;font-weight:850;letter-spacing:1.15px;text-transform:uppercase}
      .rq-gym-widget-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:10px;background:rgba(155,108,255,.13);color:#c6aaff;font-size:15px}
      .rq-gym-widget-value{display:block;margin:13px 0 4px;color:#f5f2ff;font-size:clamp(22px,2.2vw,30px);font-weight:850;letter-spacing:-1.1px;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .rq-gym-widget-sub{display:block;color:#88899e;font-size:11px;line-height:1.5}
      .rq-gym-widget-link{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:0;border:0;background:none;color:var(--rq-gym-lime);font-size:11px;font-weight:800;cursor:pointer}
      .rq-gym-widget-link:hover{color:#e0ff9c}
      .rq-gym-meter{height:5px;margin-top:13px;overflow:hidden;border-radius:20px;background:rgba(255,255,255,.08)}
      .rq-gym-meter span{display:block;height:100%;width:0;border-radius:20px;background:linear-gradient(90deg,#8b5cf6,#c7f36b);transition:width .7s cubic-bezier(.2,.8,.2,1)}
      .rq-gym-next{color:var(--rq-gym-lime)}
      @media(max-width:1050px){.rq-gym-widgets{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:600px){.rq-gym-widgets{gap:9px;margin-bottom:14px}.rq-gym-widget{padding:13px;border-radius:14px}.rq-gym-widget-value{font-size:21px;margin-top:10px}.rq-gym-widget-head{font-size:9px}.rq-gym-widget-icon{width:26px;height:26px}.rq-gym-widget-link{margin-top:9px;font-size:10px}}
      @media(prefers-reduced-motion:reduce){.rq-gym-widget,.rq-gym-meter span{transition:none!important}}
    `;
    document.head.append(style);
  }

  function statValue(label) {
    const cards = [...document.querySelectorAll("#page-content .stat-card")];
    const card = cards.find(node => node.querySelector("span")?.textContent.trim().toLowerCase().includes(label));
    return card?.querySelector("strong")?.textContent.trim() || "0";
  }

  function makeWidget({label,icon,value,detail,accent,action,actionLabel,meter}) {
    const card=document.createElement("article");
    card.className="rq-gym-widget";
    card.style.setProperty("--widget-glow",accent||"rgba(155,108,255,.14)");
    const head=document.createElement("div");head.className="rq-gym-widget-head";
    const name=document.createElement("span");name.textContent=label;
    const glyph=document.createElement("span");glyph.className="rq-gym-widget-icon";glyph.textContent=icon;
    head.append(name,glyph);
    const val=document.createElement("strong");val.className="rq-gym-widget-value";val.textContent=value;
    const sub=document.createElement("small");sub.className="rq-gym-widget-sub";sub.textContent=detail;
    card.append(head,val,sub);
    if(Number.isFinite(meter)){const track=document.createElement("div");track.className="rq-gym-meter";const fill=document.createElement("span");fill.style.width=Math.max(0,Math.min(100,meter))+"%";track.append(fill);card.append(track)}
    if(action){const btn=document.createElement("button");btn.type="button";btn.className="rq-gym-widget-link";btn.textContent=actionLabel||"Open →";btn.addEventListener("click",action);card.append(btn)}
    return card;
  }

  function enhance(content) {
    if(content.querySelector(".rq-gym-widgets")||!content.querySelector(".rq2-hero"))return;
    const stats=content.querySelector(".rq2-stats");
    const plan=content.querySelector(".rq2-program-panel");
    if(!stats||!plan)return;
    const rows=[...plan.querySelectorAll(".day-row")];
    const next=rows.find(row=>!row.querySelector(".status.completed")&&!row.querySelector(".status.skipped"))||rows[0];
    const nextName=next?.querySelector(".grow strong")?.textContent.trim()||"No training days";
    const nextButton=next?.querySelector('[data-action="open-day"]');
    const progressText=content.querySelector(".rq2-orbit strong")?.textContent.trim()||"—";
    const progressNumber=Number.parseInt(progressText,10);
    const widgets=document.createElement("section");
    widgets.className="rq-gym-widgets";
    widgets.setAttribute("aria-label","Training overview widgets");
    widgets.append(
      makeWidget({label:"Next session",icon:"↗",value:nextName,detail:next?"Your next planned training day":"Add a day to your program",accent:"rgba(199,243,107,.17)",action:nextButton?()=>nextButton.click():null,actionLabel:"Open workout →"}),
      makeWidget({label:"Program progress",icon:"◉",value:progressText,detail:"Completed training days",accent:"rgba(155,108,255,.2)",meter:Number.isFinite(progressNumber)?progressNumber:null,action:()=>document.querySelector('[data-page="workouts"]')?.click(),actionLabel:"View program →"}),
      makeWidget({label:"Workouts completed",icon:"✦",value:statValue("workouts completed"),detail:"Sessions saved in your history",accent:"rgba(199,243,107,.12)",action:()=>document.querySelector('[data-page="history"]')?.click(),actionLabel:"View history →"}),
      makeWidget({label:"Exercise library",icon:"▦",value:statValue("exercise library"),detail:"Exercises ready to explore",accent:"rgba(155,108,255,.16)",action:()=>document.querySelector('[data-page="exercises"]')?.click(),actionLabel:"Explore library →"})
    );
    stats.after(widgets);
  }

  function boot(){
    const content=document.getElementById("page-content");
    if(!content)return false;
    const observer=new MutationObserver(()=>{if(content.querySelector(".page-heading h1")?.textContent.trim()==="Dashboard")enhance(content)});
    observer.observe(content,{childList:true,subtree:true});
    if(content.querySelector(".page-heading h1")?.textContent.trim()==="Dashboard")enhance(content);
    return true;
  }
  if(!boot()){
    const observer=new MutationObserver(()=>{if(boot())observer.disconnect()});
    observer.observe(document.documentElement,{childList:true,subtree:true});
  }
})();
