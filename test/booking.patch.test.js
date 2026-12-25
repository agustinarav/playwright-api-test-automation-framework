import { createBooking } from '../business/factories/bookingFactory.js';
import { assertBookingSchema, assertResponseMetadata } from './assertions.js';
import { test, expect } from './fixtures.js';

test.describe('PATCH /booking/:id', () => {
	test('updates one field while preserving the other fields', async ({ bookingService }) => {
		const created = await bookingService.createBooking(createBooking());
		const createdBody = await created.response.json();
		const result = await bookingService.patchBooking(createdBody.bookingid, {
			firstname: 'Patched',
		});

		await assertResponseMetadata(result.response, result.durationMs, 200);
		const updated = await result.response.json();
		expect(updated.firstname).toBe('Patched');
		expect(updated.lastname).toBe('Smith');
		assertBookingSchema(updated);
	});

});
