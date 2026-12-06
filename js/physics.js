export const FIELD={w:800,h:1200,wall:24,goalW:250};
export const CFG={paddleR:47,puckR:23,puckFriction:.997,maxPuckSpeed:1250,minPuckSpeed:90,paddleMaxSpeed:1500};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeState(){return {puck:{x:400,y:600,vx:0,vy:0},paddles:[{x:400,y:150},{x:400,y:1050}],score:[0,0],status:"playing",lastGoalAt:0};}
export function stepPhysics(s,dt){
 const p=s.puck;p.x+=p.vx*dt;p.y+=p.vy*dt;
 const friction=Math.pow(CFG.puckFriction,dt*60);p.vx*=friction;p.vy*=friction;
 let speed=Math.hypot(p.vx,p.vy);if(speed>CFG.maxPuckSpeed){p.vx*=CFG.maxPuckSpeed/speed;p.vy*=CFG.maxPuckSpeed/speed;}
 const left=FIELD.wall+CFG.puckR,right=FIELD.w-FIELD.wall-CFG.puckR,top=FIELD.wall+CFG.puckR,bottom=FIELD.h-FIELD.wall-CFG.puckR;
 if(p.x<left){p.x=left;p.vx=Math.abs(p.vx)*.92;}if(p.x>right){p.x=right;p.vx=-Math.abs(p.vx)*.92;}
 const goalL=(FIELD.w-FIELD.goalW)/2,goalR=(FIELD.w+FIELD.goalW)/2;
 if(p.y<top){if(p.x>goalL&&p.x<goalR)return 1;p.y=top;p.vy=Math.abs(p.vy)*.92;}
 if(p.y>bottom){if(p.x>goalL&&p.x<goalR)return 0;p.y=bottom;p.vy=-Math.abs(p.vy)*.92;}
 for(let i=0;i<2;i++){const a=s.paddles[i],dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy),min=CFG.puckR+CFG.paddleR;if(d<min&&d>0){const nx=dx/d,ny=dy/d,over=min-d;p.x+=nx*over;p.y+=ny*over;const rel=p.vx*nx+p.vy*ny;if(rel<0){const impulse=-(1.85)*rel;p.vx+=impulse*nx;p.vy+=impulse*ny;}p.vx+=nx*65;p.vy+=ny*65;}}
 return -1;
}
export function clampPaddle(pos,player){const r=CFG.paddleR;return {x:clamp(pos.x,FIELD.wall+r,FIELD.w-FIELD.wall-r),y:player===0?clamp(pos.y,FIELD.wall+r,FIELD.h/2-r-8):clamp(pos.y,FIELD.h/2+r+8,FIELD.h-FIELD.wall-r)};}
