/** Định dạng ngày theo tiếng Việt, giờ Việt Nam. Dùng được cả ở server và client. */

/** `date` dạng YYYY-MM-DD */
export function formatDateVi(date: string) {
	return new Intl.DateTimeFormat('vi-VN', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Asia/Ho_Chi_Minh',
	}).format(new Date(`${date}T12:00:00+07:00`));
}
