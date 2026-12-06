import {FIELD,CFG,clampPaddle} from "./physics.js";
export class Controls{
 constructor(canvas,player,onMove){this.canvas=canvas;this.player=player;this.onMove=onMove;this.active=false;this.pos={x:400,y:player?950:250};this.down=e=>this.start(e);this.move=e=>this.update(e);this.up=()=>this.active=false;canvas.addEventListener("pointerdown",this.down);window.addEventListener("pointermove",this.move);window.addEventListener("pointerup",this.up);window.addEventListener("pointercancel",this.up);}
 point(e){const r=this.canvas.getBoundingClientRect(),scale=Math.min(r.width/FIELD.w,r.height/FIELD.h),w=FIELD.w*scale,h=FIELD.h*scale,ox=(r.width-w)/2,oy=(r.height-h)/2;return {x:(e.clientX-r.left-ox)/scale,y:(e.clientY-r.top-oy)/scale};}
 start(e){const p=this.point(e),own=this.player===0?p.y<FIELD.h/2:p.y>FIELD.h/2;if(own||Math.hypot(p.x-this.pos.x,p.y-this.pos.y)<CFG.paddleR*2){this.active=true;this.canvas.setPointerCapture?.(e.pointerId);this.update(e);}}
 update(e){if(!this.active)return;this.pos=clampPaddle(this.point(e),this.player);this.onMove(this.pos);}
 setPosition(p){this.pos=p;}
 destroy(){this.canvas.removeEventListener("pointerdown",this.down);window.removeEventListener("pointermove",this.move);window.removeEventListener("pointerup",this.up);window.removeEventListener("pointercancel",this.up);}
}
