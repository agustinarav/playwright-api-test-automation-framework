import { createBooking } from '../business/factories/bookingFactory.js';
import { assertBookingSchema, assertResponseMetadata } from './assertions.js';
import { test, expect } from './fixtures.js';

test.describe('GET /booking', () => {
	test('gets a booking by ID and validates its schema', async ({ bookingService }) => {
		const created = await bookingService.createBooking(createBooking());
		const createdBody = await created.response.json();
		const result = await bookingService.getBooking(createdBody.bookingid);

		await assertResponseMetadata(created.response, created.durationMs, 200);
		await assertResponseMetadata(result.response, result.durationMs, 200);
		const booking = await result.response.json();
		expect(booking.firstname).toBe('John');
		expect(booking.lastname).toBe('Smith');
		assertBookingSchema(booking);
	});
});
