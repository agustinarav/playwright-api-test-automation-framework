import { createBooking } from '../business/factories/bookingFactory.js';
import { assertBookingSchema, assertResponseMetadata } from './assertions.js';
import { test, expect } from './fixtures.js';

test.describe('PUT /booking/:id', () => {
	test('replaces all booking fields using Basic authorization', async ({ bookingService }) => {
		const created = await bookingService.createBooking(createBooking());
		const createdBody = await created.response.json();
		const replacement = createBooking({
			firstname: 'Morgan',
			lastname: 'Updated',
			totalprice: 390,
			depositpaid: false,
		});
		const result = await bookingService.updateBooking(
			createdBody.bookingid,
			replacement,
		);

		await assertResponseMetadata(created.response, created.durationMs, 200);
		await assertResponseMetadata(result.response, result.durationMs, 200);
		const updated = await result.response.json();
		expect(updated).toEqual(replacement);
		assertBookingSchema(updated);
	});

});
