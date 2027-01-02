import { createBookingDTO } from "../dto/booking.dto";
import { confirmBooking, createBooking, createIdempotencyKey, finalizedBooking, getIdempotencyKey } from "../repository/booking.repository";
import { BadRequestError, NotFoundError } from "../utils/errors/app.error";
import { generateIdempotencyKey } from "../utils/helpers/generateIdempotency";

export async function createBookingService(bookingData:createBookingDTO) {
    //Create a Booking 
    const booking = await createBooking({userId:bookingData.userId,hotelId:bookingData.hotelId,totalGuests:bookingData.totalGuests,bookingAmount:bookingData.bookingAmount});

    //Create an Idempotency Key

    const idempotencyKey = generateIdempotencyKey();

    //Create a linking 
    
    await createIdempotencyKey(idempotencyKey,booking.id)

    return {
        booking,
        idempotencyKey
    }
}

export async function finalizeBookingService(idempotencyKey:string){
    //Before Finalizing check in db that it exists or not
    const idempotencyKeyData = await getIdempotencyKey(idempotencyKey)

    if (!idempotencyKeyData) {
        throw new NotFoundError(`idempotency Key Not Exists`)
    }

    if (idempotencyKeyData?.finalized) {
        throw new BadRequestError(`Idempotency Key already Exists`)
    }

    //Cofirm the Booking
    const booking =  await confirmBooking(idempotencyKeyData?.bookingId)
    await finalizedBooking(idempotencyKey)
    return booking
} 