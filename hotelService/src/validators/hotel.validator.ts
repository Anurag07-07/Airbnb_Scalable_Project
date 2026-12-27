import { z } from 'zod'

export const hotelValidator = z.object({
    name:z.string().min(1),
    location:z.string().min(1),
    address:z.string().min(1),
    rating:z.string().optional(),
    ratingCount:z.string().optional(),
})