import {FIELD,CFG} from "./physics.js";
const lerp=(a,b,t)=>a+(b-a)*t;
export class Renderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext("2d",{alpha:false});this.w=FIELD.w;this.h=FIELD.h;this.particles=[];this.remote=null;this.last=0;this.resize();this.ro=new ResizeObserver(()=>this.resize());this.ro.observe(canvas);}
 resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.max(1,Math.floor(r.width*d));this.canvas.height=Math.max(1,Math.floor(r.height*d));}
 setRemote(v){this.remote=v;}
 draw(state,dt=0){const c=this.ctx,canvas=this.canvas,scale=Math.min(canvas.width/this.w,canvas.height/this.h),ox=(canvas.width-this.w*scale)/2,oy=(canvas.height-this.h*scale)/2;c.setTransform(1,0,0,1,0,0);c.fillStyle="#08101d";c.fillRect(0,0,canvas.width,canvas.height);c.translate(ox,oy);c.scale(scale,scale);
 const g=c.createLinearGradient(0,0,this.w,this.h);g.addColorStop(0,"#10243b");g.addColorStop(1,"#091526");c.fillStyle=g;c.fillRect(0,0,this.w,this.h);
 c.strokeStyle="#34506e";c.lineWidth=7;c.strokeRect(22,22,this.w-44,this.h-44);
 c.save();c.setLineDash([14,18]);c.strokeStyle="#7890aa66";c.lineWidth=3;c.beginPath();c.moveTo(24,this.h/2);c.lineTo(this.w-24,this.h/2);c.stroke();c.restore();
 c.beginPath();c.arc(this.w/2,this.h/2,115,0,Math.PI*2);c.strokeStyle="#6585a755";c.lineWidth=3;c.stroke();
 const gl=(this.w-FIELD.goalW)/2;c.fillStyle="#06101d";c.fillRect(gl,-4,FIELD.goalW,38);c.fillRect(gl,this.h-34,FIELD.goalW,38);
 c.shadowBlur=22;c.shadowColor="#36c9ff";c.fillStyle="#36c9ff";c.fillRect(gl,19,FIELD.goalW,5);c.shadowColor="#ff527b";c.fillStyle="#ff527b";c.fillRect(gl,this.h-24,FIELD.goalW,5);c.shadowBlur=0;
 const paddles=state.paddles||[{x:400,y:150},{x:400,y:1050}];this.drawPaddle(c,paddles[0],"#36c9ff");this.drawPaddle(c,paddles[1],"#ff527b");
 const p=state.puck;c.save();c.shadowColor="#d8f6ff";c.shadowBlur=26;c.fillStyle="#effaff";c.beginPath();c.arc(p.x,p.y,CFG.puckR,0,Math.PI*2);c.fill();c.restore();c.beginPath();c.arc(p.x-6,p.y-7,7,0,Math.PI*2);c.fillStyle="#fff";c.fill();
 this.updateParticles(dt);for(const q of this.particles){c.globalAlpha=q.life;c.fillStyle=q.color;c.beginPath();c.arc(q.x,q.y,q.r,0,Math.PI*2);c.fill();}c.globalAlpha=1;
 }
 drawPaddle(c,p,color){c.save();c.shadowColor=color;c.shadowBlur=26;c.fillStyle=color;c.beginPath();c.arc(p.x,p.y,CFG.paddleR,0,Math.PI*2);c.fill();c.shadowBlur=0;c.fillStyle="#081421";c.beginPath();c.arc(p.x,p.y,CFG.paddleR*.62,0,Math.PI*2);c.fill();c.fillStyle="#ffffff55";c.beginPath();c.arc(p.x-11,p.y-13,8,0,Math.PI*2);c.fill();c.restore();}
 burst(x,y,color){for(let i=0;i<20;i++){const a=Math.random()*Math.PI*2,v=100+Math.random()*300;this.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,r:2+Math.random()*4,color});}}
 updateParticles(dt){for(let i=this.particles.length-1;i>=0;i--){const p=this.particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6;if(p.life<=0)this.particles.splice(i,1);}if(this.particles.length>120)this.particles.splice(0,this.particles.length-120);}
 destroy(){this.ro.disconnect();}
}
