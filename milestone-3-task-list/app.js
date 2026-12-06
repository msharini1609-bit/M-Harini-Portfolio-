"use strict";
const form=document.getElementById("task-form");
const input=document.getElementById("task-input");
const list=document.getElementById("task-list");
const message=document.getElementById("message");
const count=document.getElementById("count");
const empty=document.getElementById("empty");
const KEY="practice-tasks";
let tasks=[];
function load(){try{const saved=JSON.parse(localStorage.getItem(KEY)||"[]");tasks=Array.isArray(saved)?saved.filter(x=>typeof x==="string"):[]}catch{tasks=[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(tasks))}catch{message.textContent="Unable to save in this browser."}}
function render(){list.replaceChildren();tasks.forEach((task,index)=>{const row=document.createElement("li");const text=document.createElement("span");text.textContent=task;const del=document.createElement("button");del.type="button";del.className="delete";del.textContent="Delete";del.setAttribute("aria-label","Delete task: "+task);del.addEventListener("click",()=>{tasks.splice(index,1);save();render();message.textContent="Task deleted."});row.append(text,del);list.append(row)});count.textContent=tasks.length+" "+(tasks.length===1?"task":"tasks");empty.hidden=tasks.length>0}
form.addEventListener("submit",event=>{event.preventDefault();const value=input.value.trim();if(!value){message.textContent="Please enter a task before adding it.";input.focus();return}tasks.push(value);save();render();input.value="";input.focus();message.textContent="Task added and saved."});
load();render();