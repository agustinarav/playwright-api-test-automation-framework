import { createBasicAuthorization } from '../../core/config.js';

async function measureRequest(operation) {
  const startedAt = performance.now();
  const response = await operation();

  return {
    response,
    durationMs: performance.now() - startedAt,
  };
}

export class BookingService {
  constructor(api) {
    this.api = api;
  }

  getBookings(filters = {}) {
    return measureRequest(() => this.api.get('/booking', { params: filters }));
  }

  getBooking(id) {
    return measureRequest(() => this.api.get(`/booking/${id}`));
  }

  createBooking(booking) {
    return measureRequest(() => this.api.post('/booking', { data: booking }));
  }

  updateBooking(id, booking) {
    return measureRequest(() =>
      this.api.put(`/booking/${id}`, {
        data: booking,
        headers: { Authorization: createBasicAuthorization() },
      }),
    );
  }

  patchBooking(id, booking) {
    return measureRequest(() =>
      this.api.patch(`/booking/${id}`, {
        data: booking,
        headers: { Authorization: createBasicAuthorization() },
      }),
    );
  }

  deleteBooking(id, { authorized = true } = {}) {
    const headers = authorized
      ? { Authorization: createBasicAuthorization() }
      : {};

    return measureRequest(() =>
      this.api.delete(`/booking/${id}`, { headers }),
    );
  }
}