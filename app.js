"use strict";
const STAGES = ["New", "Review", "Quote ready"];
const SEED = [
  {id:"DEMO-01",lane:"Phoenix, AZ → Reno, NV",equipment:"Dry van",cargo:"18 pallets of boxed fixtures",stage:0},
  {id:"DEMO-02",lane:"Salem, OR → Boise, ID",equipment:"Reefer",cargo:"12 pallets of boxed produce",stage:1},
  {id:"DEMO-03",lane:"Toledo, OH → Erie, PA",equipment:"Dry van",cargo:"16 pallets of empty cartons",stage:0}
];
function nextStage(stage, direction) {
  if (!Number.isInteger(stage) || stage < 0 || stage >= STAGES.length) throw new RangeError("Invalid stage");
  if (direction !== -1 && direction !== 1) throw new RangeError("Invalid direction");
  return Math.max(0, Math.min(STAGES.length-1, stage+direction));
}
function matches(load,query,equipment) {
  return (!equipment || load.equipment===equipment) &&
    [load.id,load.lane,load.cargo].some(value=>value.toLowerCase().includes(query.trim().toLowerCase()));
}
if (typeof module !== "undefined") module.exports = {nextStage,matches,SEED};
if (typeof document !== "undefined") {
  const byId=id=>document.getElementById(id);
  const node=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;};
  let loads=SEED.map(row=>({...row}));
  const board=byId("board"), search=byId("search"), equip=byId("equip");
  function draw(focusId) {
    const visible=loads.filter(load=>matches(load,search.value,equip.value));
    byId("count").textContent=visible.length+" of "+loads.length+" fictional shipments";
    const columns=STAGES.map((title,stage)=>{
      const col=node("section");col.className="column";col.append(node("h2",title));
      for(const load of visible.filter(row=>row.stage===stage)){
        const card=node("article");card.className="card";card.append(node("h3",load.id),node("p",load.lane),node("p",load.equipment+" · "+load.cargo));
        for(const [direction,label] of [[-1,"Back"],[1,"Advance"]]){
          const btn=node("button",label);btn.type="button";btn.id=load.id+"-"+label;
          btn.setAttribute("aria-label",label+" "+load.id);btn.disabled=nextStage(stage,direction)===stage;
          btn.addEventListener("click",()=>{load.stage=nextStage(stage,direction);draw(load.id);});
          card.append(btn);
        }
        col.append(card);
      }
      return col;
    });
    board.replaceChildren(...columns);
    if(focusId){const advance=byId(focusId+"-Advance");if(advance&&!advance.disabled)advance.focus();else byId(focusId+"-Back")?.focus();}
  }
  search.addEventListener("input",()=>draw());equip.addEventListener("change",()=>draw());
  byId("reset").addEventListener("click",()=>{loads=SEED.map(row=>({...row}));search.value="";equip.value="";draw();});
  draw();
}
