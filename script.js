
let participants=JSON.parse(localStorage.getItem("participants"))||[];

function render(){
const body=document.getElementById("tableBody");
body.innerHTML="";
participants.forEach((p,i)=>{
body.innerHTML+=`<tr>
<td>${i+1}</td>
<td>${p.name}</td>
<td>${p.email}</td>
<td>${p.workshop}</td>
<td><button class="delete" onclick="removeParticipant(${i})">Delete</button></td>
</tr>`;
});
document.getElementById("count").innerText=participants.length;
localStorage.setItem("participants",JSON.stringify(participants));
}

function registerParticipant(){
const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const workshop=document.getElementById("workshop").value;

if(!name||!email||!workshop){
message("Please fill all fields","red");
return;
}

if(participants.some(p=>p.email.toLowerCase()===email.toLowerCase())){
message("Duplicate entry detected!","red");
return;
}

participants.push({name,email,workshop});
message("Registration Successful!","green");
render();
}

function removeParticipant(i){
participants.splice(i,1);
render();
}

function searchParticipant(){
let q=document.getElementById("search").value.toLowerCase();
document.querySelectorAll("#tableBody tr").forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(q)?"":"none";
});
}

function message(txt,color){
let m=document.getElementById("message");
m.innerText=txt;
m.style.color=color;
}

render();
