
const USERS='users',CURRENT='currentUser';
function getUsers(){return JSON.parse(localStorage.getItem(USERS)||'[]')}
function setUsers(u){localStorage.setItem(USERS,JSON.stringify(u))}
document.addEventListener('DOMContentLoaded',()=>{
const rf=document.getElementById('registerForm');
if(rf)rf.addEventListener('submit',e=>{
e.preventDefault();
const n=fullName.value.trim(),em=email.value.trim(),r=regNo.value.trim(),m=mobile.value.trim(),p=password.value,c=confirmPassword.value;
const msg=document.getElementById('registerMsg');
if(!n||!em||!r||!m||!p||!c){msg.textContent='All fields required';return;}
if(p!==c){msg.textContent='Passwords do not match';return;}
let users=getUsers();
if(users.find(x=>x.email===em)){msg.textContent='Email already registered';return;}
users.push({name:n,email:em,reg:r,mobile:m,password:p});
setUsers(users);msg.textContent='Registration successful! Redirecting...';
setTimeout(()=>location='index.html',1200);
});
const lf=document.getElementById('loginForm');
if(lf)lf.addEventListener('submit',e=>{
e.preventDefault();
const u=getUsers().find(x=>x.email===loginEmail.value.trim()&&x.password===loginPassword.value);
const msg=document.getElementById('loginMsg');
if(!u){msg.textContent='Please register first.';return;}
localStorage.setItem(CURRENT,JSON.stringify(u));location='dashboard.html';
});
const w=document.getElementById('welcome');
if(w){
const u=JSON.parse(localStorage.getItem(CURRENT)||'null');
if(!u){location='index.html';return;}
w.textContent='Welcome, '+u.name;
document.getElementById('logoutBtn').onclick=()=>{localStorage.removeItem(CURRENT);location='index.html';};
}
});
