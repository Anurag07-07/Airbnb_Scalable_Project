import { z } from "zod";

export const BookingValidator = z.object({
    userId:z.number({message:`User Must Be Present`}),
    hotelId:z.number({message:`Hotel Must be present`}),
    totalGuests:z.number({message:`Guest must be present`}).min(1,{message:`Atleast 1 Guest must be there`}),
    bookingAmount:z.number({message:`Booking Amount must be present`}).min(1,{message:`Atleast some amount must be there`}),
})