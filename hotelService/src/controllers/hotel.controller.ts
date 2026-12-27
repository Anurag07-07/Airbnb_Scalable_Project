import { NextFunction, Request, Response } from "express";
import { createHotelService, getHotelByIdService } from "../services/hotel.service";

export async function createHotelHandler(req:Request,res:Response,next:NextFunction) {

    //Call the Service layer
    const hotelResponse = await createHotelService(req.body)

    //Return Response
    res.status(201).json({
        message:"Hotel Created Successfully",
        success:true,
        data:hotelResponse
    })
}

export async function getHotelByIdHandler(req:Request,res:Response,next:NextFunction) {

    //Call the Service layer
    const hotelResponse = await getHotelByIdService(Number(req.params.id))

    //Return Response
    res.status(201).json({
        message:"Hotel Found Successfully",
        success:true,
        data:hotelResponse
    })
}

export async function getAllHotelsHandler(req:Request,res:Response,next:NextFunction) {

}

export async function updateHotelHandler(req:Request,res:Response,next:NextFunction) {

}

export async function deleteHotelHandler(req:Request,res:Response,next:NextFunction) {

}