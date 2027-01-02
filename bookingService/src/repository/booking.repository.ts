import { Prisma } from "../src/generated/prisma/client";
import { prismaClient } from "../prisma/client";

export async function createBooking(bookingData:Prisma.BookingCreateInput) {
    const booking = await prismaClient.booking.create({
        data:bookingData
    })   

    return booking;
}

//Create Idempotency Key

export async function createIdempotencyKey(key:string,bookingId:number) {
    const IdempotencyKey = await prismaClient.idempotencyKey.create({
        data:{
            key:key,
            booking:{
                connect:{
                    id:bookingId
                }
            }
        }
    })

    return IdempotencyKey
}

/**
 * Get Idempotency Key 
 */

export async function getIdempotencyKey(key:string) {
    const idempotencyKey = await prismaClient.idempotencyKey.findUnique({
        where:{
            key:key
        }
    })

    return idempotencyKey;
}

/**
 * Get Booking by ID
 */

export async function getBookingById(bookingId:number) {
    const booking  = await prismaClient.booking.findUnique({
        where:{
            id:bookingId
        }
    })

    return booking
}

/**
 * Change Booking Status 
 * This Function is not good because it take a status 
 * so anyone has a permision to change the status 
 * like from ticket => pending => confirmed => cancelled
 *                             => cancelled only two state possible but if anyone has permission they can maybe change it to pending again 
 */     


// export async function changeBookingStatus(bookingId:number,status:Prisma.EnumBookingStatusFieldUpdateOperationsInput) {
//     const booking = await prismaClient.booking.update({
//         where:{
//             id:bookingId
//         },
//         data:{
//             status:status
//         }
//     })

//     return booking
// }

/**
 * So make a confirm booking function and restrict the permission
 */

export async function confirmBooking(bookingId:number) {
    const booking  = await prismaClient.booking.update({
        data:{
            status:"CONFIRMED"    
        },
        where:{
            id:bookingId
        }
    })

    return booking
}


/**
 * Finalized Booking 
 *  */ 

export async function finalizedBooking(key:string) {
    const finalized = await prismaClient.idempotencyKey.update({
        where:{
            key:key
        },
        data:{
            finalized:true
        }
    })

    return finalized;
}