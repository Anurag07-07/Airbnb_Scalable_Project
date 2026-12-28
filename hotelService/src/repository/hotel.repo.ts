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
    const hotel = await Hotel.findAll();

    console.log(hotel);

    if (!hotel) {
        console.log(`No Hotel Present`);
        throw new NotFoundError('No Hotel registered')
    }

    return hotel;
}