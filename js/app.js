import {authenticate,configured,db,ref,onValue} from "./firebase.js";
import {Multiplayer} from "./multiplayer.js";
import {quickMatch} from "./matchmaking.js";
import {Game} from "./game.js";
import {$,showScreen,message,setConnection,showResult} from "./ui.js";
let user=null,net=null,game=null,mode="online",lastGame=null;
function resetGame(){if(game){game.stop();game=null;}if(net){net.destroy();net=null;}}
async function enter(n,practice=false){resetGame();net=n;mode=practice?"practice":"online";showScreen("gameScreen");$("gameRoomLabel").textContent=practice?"PRACTICE MODE":`ROOM ${net.room}`;$("matchStatus").textContent=practice?"VS AI":"WAITING FOR OPPONENT";$("blueName").textContent=net?.player===1?"OPPONENT":"YOU";$("redName").textContent=net?.player===1?"YOU":"OPPONENT";game=new Game($("gameCanvas"),net,net?.player??0,practice);game.start();if(practice){game.state.status="playing";} }
async function withBusy(fn){try{message("Connecting…");await fn();}catch(e){console.error(e);message(e.message||"Something went wrong.");}}
async function init(){if(!configured){setConnection(false);message("Configure Firebase in js/firebase.js to enable online play. Practice mode works now.");}else{try{user=await authenticate();setConnection(true);onValue(ref(db,".info/connected"),s=>setConnection(!!s.val()));}catch(e){message(e.message);}}
 $("createRoomBtn").onclick=()=>withBusy(async()=>{if(!user)throw new Error("Configure Firebase and sign in first.");const n=new Multiplayer(user.uid),id=await n.create(true);net=n;$("displayRoomCode").textContent=id;$("waitingStatus").textContent="Room open · 1 / 2 players";showScreen("waiting");n.on("players",p=>{if(Object.keys(p).length===2){$("waitingStatus").textContent="Opponent connected · starting…";setTimeout(()=>enter(n),500);}});});
 $("joinRoomBtn").onclick=()=>withBusy(async()=>{if(!user)throw new Error("Configure Firebase and sign in first.");const id=$("roomCodeInput").value.trim();if(id.length!==6)throw new Error("Enter a 6-character room code.");const n=new Multiplayer(user.uid);await n.join(id);enter(n);});
 $("quickMatchBtn").onclick=()=>withBusy(async()=>{if(!user)throw new Error("Configure Firebase and sign in first.");const n=await quickMatch(user.uid);if(n.player===0){$("displayRoomCode").textContent=n.room;showScreen("waiting");n.on("players",p=>{if(Object.keys(p).length===2)setTimeout(()=>enter(n),400);});}else enter(n);});
 $("practiceBtn").onclick=()=>enter(null,true);
 $("copyCodeBtn").onclick=()=>navigator.clipboard?.writeText($("displayRoomCode").textContent);
 $("cancelWaitBtn").onclick=async()=>{if(net)await net.leave();resetGame();showScreen("lobby");};
 $("leaveGameBtn").onclick=async()=>{if(net)await net.leave();resetGame();$("resultModal").classList.add("hidden");showScreen("lobby");};
 $("lobbyBtn").onclick=async()=>{if(net)await net.leave();resetGame();$("resultModal").classList.add("hidden");showScreen("lobby");};
 $("rematchBtn").onclick=async()=>{if(mode==="practice"){ $("resultModal").classList.add("hidden");enter(null,true);}else{message("Create or join a new room for the next match.");$("resultModal").classList.add("hidden");if(net)await net.leave();resetGame();showScreen("lobby");}};
 $("roomCodeInput").addEventListener("input",e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""));
 // Watch for terminal score/status without coupling the renderer to DOM updates.
 const watch=()=>{if(game&&game.state.status==="finished"&&!$("resultModal").classList.contains("hidden"))return;if(game&&game.state.status==="finished"){showResult(game.state.score,game.player);}};
 setInterval(watch,250);
}
init();
