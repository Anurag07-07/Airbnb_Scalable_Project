import { NextFunction, Request, Response } from "express";
import { createHotelService, getAllHotelService, getHotelByIdService, softDeleteHotelService, updateHotelService } from "../services/hotel.service";
import { StatusCodes } from "http-status-codes";

export async function createHotelHandler(req:Request,res:Response,next:NextFunction) {

    //Call the Service layer
    const hotelResponse = await createHotelService(req.body)

    //Return Response
    res.status(StatusCodes.CREATED).json({
        message:"Hotel Created Successfully",
        success:true,
        data:hotelResponse
    })
}

export async function getHotelByIdHandler(req:Request,res:Response,next:NextFunction) {

    //Call the Service layer
    const hotelResponse = await getHotelByIdService(Number(req.params.id))

    //Return Response
    res.status(StatusCodes.OK).json({
        message:"Hotel Found Successfully",
        success:true,
        data:hotelResponse
    })
}

export async function getAllHotelsHandler(req:Request,res:Response,next:NextFunction) {
    
    //Service Call 
    const hotelResponse = await getAllHotelService();

    //Return Response 
    res.status(StatusCodes.OK).json({
        message:`Hotel Found Successfully`,
        success:true,
        data:hotelResponse
    })
}

export async function updateHotelHandler(req:Request,res:Response,next:NextFunction) {
    //Calling Service 
    const hotelResponse = await updateHotelService(Number(req.params.id),req.body);
    res.status(StatusCodes.OK).json({
        message:`Hotel Updated Successfully`,
        success:true,
        data:hotelResponse
    })
}

export async function deleteHotelHandler(req:Request,res:Response,next:NextFunction) {
    //Service Call
    const key = Number(req.params.id);
    const hotelResponse = await softDeleteHotelService(key);

    res.status(StatusCodes.MOVED_PERMANENTLY).json({
        message:`Hotel with ${key} deleted successfully`,
        success:true,
        data:hotelResponse
    })
}