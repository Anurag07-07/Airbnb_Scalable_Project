import logger from "../config/logger.config";
import Hotel from "../db/models/hotel";
import { createHotelDTO } from "../dtos/hotel.dtos";
import { NotFoundError } from "../utils/errors/app.error";

export async function createHotel(hotelData:createHotelDTO) {
    
    const hotel = await Hotel.create({
        name:hotelData.name,
        location:hotelData.location,
        address:hotelData.address,
        rating:hotelData.rating,
        ratingCount:hotelData.ratingCount
    })

    logger.info(`Hotel Created : ${hotel.id}`)

    return hotel
}

export async function getHotelById(id:number) {
    const hotel = await Hotel.findByPk(id)

    if (!hotel) {
        console.log("Hotel with this id not present with id " + id);
        throw new NotFoundError("Hotel not Found!!")
    }

    return hotel;
}

export async function getAllHotels() {
    const hotel = await Hotel.findAll({
        where:{
            deletedAt:null
        }
    });

    console.log(hotel);

    if (!hotel) {
        logger.error(`No Hotel Present`);
        throw new NotFoundError('No Hotel registered')
    }

    return hotel;
}

export async function softDeleteHotel(id:number) {
    const hotel = await Hotel.findByPk(id);

    if (!hotel) {
        logger.error(`Hotel with ${id} not present`)
        throw new NotFoundError(`Hotle with Id ${id} not found`)
    }

    hotel.deletedAt = new Date();
    await hotel.save();

    return hotel;
}

export async function updateHotel(id:number,data:createHotelDTO) {
    //Find the hotel with this id
    const hotel = await Hotel.findByPk(id);

    if (!hotel) {
        logger.error(`Hotel with ${id} not present`)
        throw new Error(`Hotel not Present with id ${id}`)
    }

    if (hotel.deletedAt!=null) {
        logger.error(`Hotel with ${id} not present`)
        throw new Error(`Hotel not Present with id ${id}`)
    }

    //If Find Hotel
    const updated_hotel = Hotel.update({
        name:data.name,
        address:data.address,
        location:data.location,
        rating:data.rating,
        ratingCount:data.ratingCount
    },{
        where:{
            id:hotel.id
        }
    })
    //Then Update the data
    return updated_hotel   
}