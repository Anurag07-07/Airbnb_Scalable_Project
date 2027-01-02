import {v4 as uuidV4} from 'uuid'
export const generateIdempotencyKey = ():string=>{
    return uuidV4();
}

