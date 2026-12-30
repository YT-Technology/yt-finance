/* yt-firebase-account-v1: shared Firebase account (same account as YT Store) */
(function(){var s=document.createElement('style');s.textContent="\n.ytfa-btn{position:fixed;inset-inline-start:14px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:2147482900;display:flex;align-items:center;gap:8px;padding:7px 14px 7px 7px;border-radius:999px;background:rgba(8,14,28,.82);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border:1px solid rgba(10,132,255,.65);color:#eaf4ff;font-family:Cairo,Inter,system-ui,sans-serif;font-weight:900;font-size:14px;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 12px 30px rgba(0,0,0,.45)}\n[dir=\"rtl\"] .ytfa-btn{padding:7px 7px 7px 14px}\n.ytfa-ava{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#2c2c30,#17171a);color:#d7d7dc;font-size:15px;font-weight:900;flex:none}\n.ytfa-ava svg{width:19px;height:19px}\n.ytfa-btn.signed .ytfa-ava{background:linear-gradient(160deg,#0a84ff,#5e5ce6);color:#fff}\n.ytfa-wrap{position:fixed;inset:0;z-index:2147482950;display:none;font-family:Cairo,Inter,system-ui,sans-serif}\n.ytfa-wrap.open{display:block}\n.ytfa-scrim{position:absolute;inset:0;background:rgba(0,0,0,.58);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}\n.ytfa-sheet{position:absolute;left:0;right:0;bottom:0;max-height:94vh;overflow-y:auto;background:#101114;color:#f5f5f7;border-radius:30px 30px 0 0;border-top:1px solid rgba(255,255,255,.14);padding:14px 22px calc(30px + env(safe-area-inset-bottom,0px));box-shadow:0 -24px 70px rgba(0,0,0,.55)}\n@media(min-width:760px){.ytfa-sheet{left:50%;right:auto;transform:translateX(-50%);width:min(520px,94vw);bottom:26px;border-radius:30px;border:1px solid rgba(255,255,255,.14)}}\n.ytfa-sheet h3{margin:2px 0 4px;font-size:27px;font-weight:900}\n.ytfa-sub{margin:0 0 16px;color:#98989f;font-size:14px;font-weight:700;line-height:1.8}\n.ytfa-close{position:absolute;top:14px;inset-inline-end:16px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(120,130,150,.22);color:#f5f5f7;font-size:15px;cursor:pointer}\n.ytfa-seg{display:flex;background:rgba(120,130,150,.18);border-radius:14px;padding:3px;gap:3px;margin:14px 0}\n.ytfa-seg button{flex:1;border:0;background:transparent;color:#98989f;border-radius:11px;padding:10px;font-family:inherit;font-weight:900;cursor:pointer}\n.ytfa-seg button.on{background:#48484d;color:#fff}\n.ytfa-form{display:grid;gap:11px}\n.ytfa-field{display:grid;gap:6px}.ytfa-field label{font-size:13px;font-weight:900;color:#98989f}\n.ytfa-field input{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.14);background:rgba(120,130,150,.13);color:#f5f5f7;border-radius:15px;padding:13px 15px;font:700 16px Cairo,Inter,sans-serif;outline:none}\n.ytfa-field input:focus{border-color:rgba(10,132,255,.65);box-shadow:0 0 0 4px rgba(10,132,255,.15)}\n.ytfa-main{border:0;border-radius:15px;padding:14px;background:#0a84ff;color:#fff;font-family:inherit;font-weight:900;font-size:16px;cursor:pointer}\n.ytfa-main:disabled{opacity:.55}\n.ytfa-link{border:0;background:none;color:#409cff;font-family:inherit;font-weight:900;cursor:pointer;padding:8px}\n.ytfa-msg{display:none;border-radius:15px;padding:12px 14px;font-size:13.5px;font-weight:800;line-height:1.8}\n.ytfa-msg.show{display:block}.ytfa-msg.err{background:rgba(255,69,58,.13);color:#ff9f99}.ytfa-msg.ok{background:rgba(48,209,88,.13);color:#7ee2a0}\n.ytfa-hero{display:flex;align-items:center;gap:14px;margin:14px 0}\n.ytfa-hero .ytfa-ava{width:58px;height:58px;font-size:25px;background:linear-gradient(160deg,#0a84ff,#5e5ce6);color:#fff}\n.ytfa-hero b{display:block;font-size:19px}.ytfa-hero span{color:#98989f;font-size:13.5px;font-weight:700;word-break:break-all}\n.ytfa-out{width:100%;margin-top:14px;border:0;border-radius:15px;padding:13px;background:rgba(255,69,58,.13);color:#ff9f99;font-family:inherit;font-weight:900;font-size:15px;cursor:pointer}\n";document.head.appendChild(s);})();

(function(){
"use strict";
if(window.YTFirebaseAccount)return;
var APP_ID="finance",APP_AR="YT Finance",APP_EN="YT Finance";
var FB={apiKey:"AIzaSyCBaCiXZWr5xOcEp2FzX5RHCSmwGwjcguk",authDomain:"yc-store-96c34.firebaseapp.com",projectId:"yc-store-96c34",storageBucket:"yc-store-96c34.firebasestorage.app",messagingSenderId:"91826031311",appId:"1:91826031311:web:fc27dcb23555b58c0b85ba",measurementId:"G-QFNPLZREDW"};
var session=null,user=null,mode="login",busy=false;
try{session=JSON.parse(localStorage.getItem("ytstore-firebase-session-v1")||"null")}catch(e){}
if(session&&session.user)user=session.user;
function en(){var l=(document.documentElement.lang||"").toLowerCase();return l.indexOf("en")===0}
function t(ar,enText){return en()?enText:ar}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function name(){return (user&&user.user_metadata&&user.user_metadata.display_name)||((user&&user.email)||"").split("@")[0]||t("مستخدم YT","YT user")}
function save(s){session=s&&s.idToken?s:null;user=session?session.user:null;
  try{session?localStorage.setItem("ytstore-firebase-session-v1",JSON.stringify(session)):localStorage.removeItem("ytstore-firebase-session-v1")}catch(e){}
  renderBtn()}
function fromFb(d,fallback){
  var n=d.displayName||fallback||(user&&user.user_metadata&&user.user_metadata.display_name)||"";
  return{idToken:d.idToken,refreshToken:d.refreshToken||(session&&session.refreshToken)||null,
    expiresAt:Date.now()+Number(d.expiresIn||3600)*1000,
    user:{id:d.localId||(user&&user.id),email:d.email||(user&&user.email)||"",user_metadata:{display_name:n}}};
}
function json(url,opts){
  opts=opts||{};opts.headers=Object.assign({"Content-Type":"application/json"},opts.headers||{});
  var ctl=("AbortController" in window)?new AbortController():null;
  var timer=ctl?setTimeout(function(){ctl.abort()},10000):null;
  if(ctl)opts.signal=ctl.signal;
  return fetch(url,opts).then(function(r){
    return r.text().then(function(text){
      var data=null;try{data=text?JSON.parse(text):null}catch(e){}
      if(!r.ok){var fe=(data&&data.error)||{};var code=typeof fe==="string"?fe:(fe.message||fe.status||("HTTP "+r.status));
        var err=new Error(code);err.code=String(code);err.status=r.status;throw err}
      return data;
    });
  }).finally(function(){if(timer)clearTimeout(timer)});
}
function auth(action,body){return json("https://identitytoolkit.googleapis.com/v1/accounts:"+action+"?key="+encodeURIComponent(FB.apiKey),
  {method:"POST",body:JSON.stringify(body||{})})}
function refresh(){
  if(!session||!session.refreshToken)return Promise.resolve(false);
  return json("https://securetoken.googleapis.com/v1/token?key="+encodeURIComponent(FB.apiKey),
    {method:"POST",body:JSON.stringify({grant_type:"refresh_token",refresh_token:session.refreshToken})})
    .then(function(d){save({idToken:d.id_token,refreshToken:d.refresh_token||session.refreshToken,
      expiresAt:Date.now()+Number(d.expires_in||3600)*1000,
      user:Object.assign({},user||{},{id:d.user_id||(user&&user.id)})});return true})
    .catch(function(){save(null);return false});
}
function syncProfile(){
  if(!user)return Promise.resolve();
  var fields={display_name:{stringValue:name()},email:{stringValue:user.email||""},
    last_app:{stringValue:APP_ID},updated_at:{timestampValue:new Date().toISOString()}};
  return json("https://firestore.googleapis.com/v1/projects/"+FB.projectId+"/databases/(default)/documents/users/"+encodeURIComponent(user.id),
    {method:"PATCH",headers:{Authorization:"Bearer "+session.idToken},body:JSON.stringify({fields:fields})}).catch(function(){});
}
function errText(e){
  var m=String((e&&e.code)||(e&&e.message)||"");
  if(/OPERATION_NOT_ALLOWED|CONFIGURATION_NOT_FOUND/i.test(m))return t("الحسابات مستنية تفعيل Firebase: فعّل تسجيل الدخول بالإيميل وكلمة السر من Authentication في Firebase Console.","Accounts are waiting for Firebase setup: enable Email/Password sign-in under Authentication in the Firebase Console.");
  if(/EMAIL_EXISTS/i.test(m))return t("الحساب ده موجود أصلًا — سجّل دخولك.","This account already exists — sign in instead.");
  if(/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|USER_NOT_FOUND/i.test(m))return t("الإيميل أو كلمة السر غلط.","Wrong email or password.");
  if(/WEAK_PASSWORD/i.test(m))return t("كلمة السر لازم تكون 6 حروف أو أكتر.","Password must be at least 6 characters.");
  if(/INVALID_EMAIL|MISSING_EMAIL/i.test(m))return t("اكتب إيميل صحيح.","Enter a valid email.");
  if(/TOO_MANY_ATTEMPTS|RATE_LIMIT/i.test(m))return t("محاولات كتير — استنى شوية وجرّب تاني.","Too many attempts — wait a bit and try again.");
  return t("حصلت مشكلة في الحساب — اتأكد من النت وجرّب تاني.","Something went wrong — check your connection and try again.");
}
var btn=document.createElement("button");
btn.type="button";btn.className="ytfa-btn";btn.id="ytfaBtn";
btn.setAttribute("aria-label",t("الحساب","Account"));
document.body.appendChild(btn);
var wrap=document.createElement("div");
wrap.className="ytfa-wrap";wrap.id="ytfaWrap";wrap.setAttribute("aria-hidden","true");
wrap.innerHTML='<div class="ytfa-scrim" id="ytfaScrim"></div><div class="ytfa-sheet" role="dialog" aria-modal="true"><button class="ytfa-close" id="ytfaClose" type="button" aria-label="Close">✕</button><div id="ytfaBody"></div></div>';
document.body.appendChild(wrap);
function personSVG(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>'}
function renderBtn(){
  btn.classList.toggle("signed",!!user);
  btn.innerHTML='<span class="ytfa-ava">'+(user?esc(name().trim().charAt(0).toUpperCase()||"Y"):personSVG())+'</span><span>'+esc(user?name().split(" ")[0]:t("حسابي","My account"))+"</span>";
}
function msg(text,ok){var el=document.getElementById("ytfaMsg");if(!el)return;
  el.textContent=text||"";el.className="ytfa-msg"+(text?" show "+(ok?"ok":"err"):"")}
function render(){
  var body=document.getElementById("ytfaBody");if(!body)return;
  var app=en()?APP_EN:APP_AR;
  if(!user){
    body.innerHTML="<h3>"+t("الحساب","Account")+"</h3><p class=\"ytfa-sub\">"+
      t("نفس حساب YT Store بيشتغل هنا في "+app+" وكل تطبيقات YT Technology — اعمله مرة واحدة وسجّل بيه في أي تطبيق.",
        "Your YT Store account works here in "+app+" and every YT Technology app — create it once and sign in anywhere.")+"</p>"+
      '<div class="ytfa-seg"><button type="button" id="ytfaTabLogin" class="'+(mode==="login"?"on":"")+'">'+t("تسجيل الدخول","Sign in")+'</button>'+
      '<button type="button" id="ytfaTabSignup" class="'+(mode==="signup"?"on":"")+'">'+t("حساب جديد","New account")+"</button></div>"+
      '<form class="ytfa-form" id="ytfaForm">'+
      (mode==="signup"?'<div class="ytfa-field"><label for="ytfaName">'+t("اسمك اللي هيظهر في التطبيقات","Your display name")+'</label><input id="ytfaName" type="text" autocomplete="name" maxlength="40" required placeholder="'+t("مثال: يوسف","e.g. Youssif")+'"></div>':"")+
      '<div class="ytfa-field"><label for="ytfaEmail">'+t("الإيميل","Email")+'</label><input id="ytfaEmail" type="email" autocomplete="email" inputmode="email" required placeholder="name@email.com"></div>'+
      '<div class="ytfa-field"><label for="ytfaPass">'+t("كلمة السر","Password")+'</label><input id="ytfaPass" type="password" autocomplete="'+(mode==="signup"?"new-password":"current-password")+'" minlength="6" required placeholder="'+t("6 حروف أو أكتر","6+ characters")+'"></div>'+
      '<div class="ytfa-msg" id="ytfaMsg" role="status"></div>'+
      '<button class="ytfa-main" id="ytfaSubmit" type="submit">'+(mode==="signup"?t("إنشاء الحساب","Create account"):t("تسجيل الدخول","Sign in"))+"</button>"+
      (mode==="login"?'<button class="ytfa-link" type="button" id="ytfaReset">'+t("نسيت كلمة السر؟","Forgot password?")+"</button>":"")+
      "</form>";
    document.getElementById("ytfaTabLogin").onclick=function(){mode="login";render()};
    document.getElementById("ytfaTabSignup").onclick=function(){mode="signup";render()};
    document.getElementById("ytfaForm").addEventListener("submit",submit);
    var rs=document.getElementById("ytfaReset");if(rs)rs.onclick=reset;
    return;
  }
  body.innerHTML="<h3>"+t("حسابي","My account")+"</h3><p class=\"ytfa-sub\">"+
    t("ده نفس حسابك في YT Store وكل تطبيقات YT Technology.","This is your same account across YT Store and all YT Technology apps.")+"</p>"+
    '<div class="ytfa-hero"><div class="ytfa-ava">'+esc(name().trim().charAt(0).toUpperCase()||"Y")+"</div><div><b>"+esc(name())+"</b><span>"+esc(user.email||"")+"</span></div></div>"+
    '<form class="ytfa-form" id="ytfaProfile"><div class="ytfa-field"><label for="ytfaProfileName">'+t("اسم العرض","Display name")+'</label>'+
    '<input id="ytfaProfileName" type="text" maxlength="40" value="'+esc(name())+'"></div>'+
    '<div class="ytfa-msg" id="ytfaMsg" role="status"></div>'+
    '<button class="ytfa-main" type="submit">'+t("حفظ الاسم","Save name")+"</button></form>"+
    '<button class="ytfa-out" type="button" id="ytfaOut">'+t("تسجيل الخروج","Sign out")+"</button>";
  document.getElementById("ytfaProfile").addEventListener("submit",saveName);
  document.getElementById("ytfaOut").onclick=function(){save(null);close()};
}
function open(){render();wrap.classList.add("open");wrap.setAttribute("aria-hidden","false")}
function close(){wrap.classList.remove("open");wrap.setAttribute("aria-hidden","true")}
btn.onclick=open;
document.getElementById("ytfaClose").onclick=close;
document.getElementById("ytfaScrim").onclick=close;
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
function submit(ev){
  ev.preventDefault();if(busy)return;busy=true;
  var b=document.getElementById("ytfaSubmit");if(b)b.disabled=true;msg("");
  var email=document.getElementById("ytfaEmail").value.trim();
  var pass=document.getElementById("ytfaPass").value;
  var nameEl=document.getElementById("ytfaName");
  var nm=nameEl?nameEl.value.trim():"";
  var p;
  if(mode==="signup"){
    p=auth("signUp",{email:email,password:pass,returnSecureToken:true}).then(function(d){
      save(fromFb(d,nm));
      if(!nm)return;
      return auth("update",{idToken:session.idToken,displayName:nm,returnSecureToken:true})
        .then(function(u){save(fromFb(u,nm))}).catch(function(){});
    });
  }else{
    p=auth("signInWithPassword",{email:email,password:pass,returnSecureToken:true}).then(function(d){
      save(fromFb(d));
      return auth("lookup",{idToken:session.idToken}).then(function(l){
        var u=l&&l.users&&l.users[0];
        if(u){session.user={id:u.localId,email:u.email||email,user_metadata:{display_name:u.displayName||name()}};save(session)}
      }).catch(function(){});
    });
  }
  p.then(function(){return syncProfile()})
   .then(function(){renderBtn();render()})
   .catch(function(e){msg(errText(e))})
   .finally(function(){busy=false;var bb=document.getElementById("ytfaSubmit");if(bb)bb.disabled=false});
}
function reset(){
  var email=(document.getElementById("ytfaEmail")||{}).value;
  email=email?email.trim():"";
  if(!email){msg(t("اكتب إيميلك الأول وبعدين دوس نسيت كلمة السر.","Enter your email first, then tap Forgot password."));return}
  auth("sendOobCode",{requestType:"PASSWORD_RESET",email:email})
    .then(function(){msg(t("بعتنا رابط تغيير كلمة السر على إيميلك.","We sent a password reset link to your email."),true)})
    .catch(function(e){msg(errText(e))});
}
function saveName(ev){
  ev.preventDefault();
  var nm=document.getElementById("ytfaProfileName").value.trim();
  if(!nm){msg(t("اكتب اسمك الأول.","Enter your name first."));return}
  auth("update",{idToken:session.idToken,displayName:nm,returnSecureToken:true})
    .then(function(u){save(fromFb(u,nm));return syncProfile()})
    .then(function(){renderBtn();render();msg(t("اتحفظ الاسم.","Name saved."),true)})
    .catch(function(e){msg(errText(e))});
}
renderBtn();
if(session&&session.expiresAt&&session.expiresAt<Date.now()+60000)refresh();
else if(session&&session.idToken){
  auth("lookup",{idToken:session.idToken}).then(function(l){
    var u=l&&l.users&&l.users[0];
    if(u){session.user={id:u.localId,email:u.email||"",user_metadata:{display_name:u.displayName||name()}};save(session)}
  }).catch(function(){refresh()});
}
window.YTFirebaseAccount={open:open,close:close,getUser:function(){return user}};
})();
