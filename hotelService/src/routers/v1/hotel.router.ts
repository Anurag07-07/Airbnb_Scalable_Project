import express from 'express';
import { createHotelHandler, deleteHotelHandler, getAllHotelsHandler, getHotelByIdHandler, updateHotelHandler } from '../../controllers/hotel.controller';
import { validateRequestBody } from '../../validators';
import { hotelValidator } from '../../validators/hotel.validator';
const hotelRouter = express.Router();


hotelRouter.post('/', validateRequestBody(hotelValidator) ,createHotelHandler); // TODO: Resolve this TS compilation issue
hotelRouter.get('/:id', getHotelByIdHandler); // TODO: Resolve this TS compilation issue
hotelRouter.get('/', getAllHotelsHandler); 
hotelRouter.delete('/:id', deleteHotelHandler); 
hotelRouter.put('/:id',validateRequestBody(hotelValidator) , updateHotelHandler); 

hotelRouter.get('/health', (req, res) => {
    res.status(200).send('OK');
});

export default hotelRouter;