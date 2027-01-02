import { NextFunction, Request, Response } from "express";
import { createBookingService, finalizeBookingService } from "../services/booking.service";
import { StatusCodes } from "http-status-codes";

export async function createBookingHandler(req:Request,res:Response,next:NextFunction) {
    //Call the Service
    const booking  = await createBookingService(req.body)

    //Send the Response
    res.status(StatusCodes.CREATED).json({
        booking:booking.booking,
        IdempotencyKey:booking.idempotencyKey
    })
}

export async function confirmBookingHandler(req:Request,res:Response,next:NextFunction) {
    //Call the Service
    const confirm  = await finalizeBookingService(req.params.IdempotencyKey)

    //Send the Response
    res.status(StatusCodes.CREATED).json({
        message:`Booking Finalized`,
        data:confirm
    })
}