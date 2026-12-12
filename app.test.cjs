"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {nextStage,matches,SEED}=require("./app.js");
test("A shipment advances one stage at a time and cannot pass Quote ready",()=>{assert.equal(nextStage(0,1),1);assert.equal(nextStage(1,1),2);assert.equal(nextStage(2,1),2);assert.throws(()=>nextStage(0,2));});
test("Reversing cannot move before New",()=>{assert.equal(nextStage(2,-1),1);assert.equal(nextStage(0,-1),0);});
test("Case-insensitive search combines with equipment filter",()=>{assert.equal(matches(SEED[0],"  rEnO ","Dry van"),true);assert.equal(matches(SEED[0],"reno","Reefer"),false);assert.equal(matches(SEED[1],"demo-02",""),true);});
