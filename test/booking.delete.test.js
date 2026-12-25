import { createBooking } from '../business/factories/bookingFactory.js';
import { assertResponseMetadata } from './assertions.js';
import { test, expect } from './fixtures.js';

test.describe('DELETE /booking/:id', () => {
	test('deletes a booking using Basic authorization', async ({ bookingService }) => {
		const created = await bookingService.createBooking(createBooking());
		const createdBody = await created.response.json();
		const result = await bookingService.deleteBooking(createdBody.bookingid);

		await assertResponseMetadata(created.response, created.durationMs, 200);
		await assertResponseMetadata(
			result.response,
			result.durationMs,
			201,
			'text/plain',
		);
		expect(await result.response.text()).toContain('Created');
	});

});
