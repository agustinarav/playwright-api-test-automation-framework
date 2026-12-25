export const API_BASE_URL =
	process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com';

export const API_USERNAME = 'admin';
export const API_PASSWORD = 'password123';

export function createBasicAuthorization() {
	const credentials = Buffer.from(
		`${API_USERNAME}:${API_PASSWORD}`,
	).toString('base64');

	return `Basic ${credentials}`;
}