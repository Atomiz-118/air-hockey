export const $=id=>document.getElementById(id);
export function showScreen(name){["lobby","waiting","gameScreen"].forEach(id=>$(id).classList.toggle("hidden",id!==name));}
export function message(t){$("lobbyMessage").textContent=t;}
export function setConnection(ok){$("connectionDot").classList.toggle("online",!!ok);$("connectionText").textContent=ok?"CONNECTED":"OFFLINE";}
export function showResult(score,player){const won=score[player]>score[1-player];$("resultTitle").textContent=won?"VICTORY":"DEFEAT";$("resultTitle").style.color=won?"#36c9ff":"#ff527b";$("resultSubtitle").textContent=`${score[0]}  —  ${score[1]}`;$("resultModal").classList.remove("hidden");}
