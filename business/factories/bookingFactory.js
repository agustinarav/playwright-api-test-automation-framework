export function createBooking(overrides = {}) {
  return {
    firstname: 'John',
    lastname: 'Smith',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-12-22',
      checkout: '2026-12-25',
    },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}