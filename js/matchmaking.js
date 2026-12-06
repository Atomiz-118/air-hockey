import {Multiplayer,findQuickRoom} from "./multiplayer.js";
export async function quickMatch(uid){const id=await findQuickRoom(uid);const net=new Multiplayer(uid);if(id){try{await net.join(id);return net;}catch(e){net.destroy();return quickMatch(uid);}}await net.create(false);return net;}
