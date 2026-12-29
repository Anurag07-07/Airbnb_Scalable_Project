import { createHotelDTO } from "../dtos/hotel.dtos";
import { createHotel,  getAllHotels, getHotelById, softDeleteHotel, updateHotel } from "../repository/hotel.repo";

//This layer is for business logic 
export async function createHotelService(hotelData:createHotelDTO) {
    const hotel = await createHotel(hotelData)
    return hotel
}

export async function getHotelByIdService(id:number) {
    const hotel = await getHotelById(id);
    return hotel;
}

export async function getAllHotelService() {
    const hotel = await getAllHotels()
    return hotel;
}

export async function softDeleteHotelService(id:number) {
    const hotel = await softDeleteHotel(id);
    return hotel;
}

export async function updateHotelService(id:number,data:createHotelDTO) {
    const hotel = await updateHotel(id,data);
    return hotel;
}