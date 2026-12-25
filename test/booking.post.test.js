import { createBooking } from '../business/factories/bookingFactory.js';
import { assertBookingSchema, assertResponseMetadata } from './assertions.js';
import { test, expect } from './fixtures.js';

test.describe('POST /booking', () => {
	test('creates a booking with the factory defaults', async ({ bookingService }) => {
		const bookingData = createBooking();
		const result = await bookingService.createBooking(bookingData);

		await assertResponseMetadata(result.response, result.durationMs, 200);
		const body = await result.response.json();
		expect(body.bookingid).toEqual(expect.any(Number));
		expect(body.booking).toEqual(bookingData);
		assertBookingSchema(body.booking);
	});

});
