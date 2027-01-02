import express from 'express';
import {  validateRequestBody } from '../../validators';
import { BookingValidator } from '../../validators/createBooking.validator';
import { confirmBookingHandler, createBookingHandler } from '../../controllers/booking.controller';

const bookingRouter = express.Router();

bookingRouter.post('/', validateRequestBody(BookingValidator), createBookingHandler); // TODO: Resolve this TS compilation issue
bookingRouter.post('/confirm/:IdempotencyKey', confirmBookingHandler); // TODO: Resolve this TS compilation issue


bookingRouter.get('/health', (req, res) => {
    res.status(200).send('OK');
});

export default bookingRouter;