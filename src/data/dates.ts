/**
 * Dữ liệu cho trang /dates.
 *
 * Mỗi buổi hẹn là một object trong mảng DATES bên dưới -> tự động có trang
 * riêng tại /dates/<slug>. Muốn thêm buổi hẹn mới: copy object, đổi slug,
 * điền nội dung, và bỏ ảnh vào public/dates/<slug>/.
 *
 * Phần `review` để trống cho tới khi buổi hẹn diễn ra, sau đó bỏ comment và điền cảm nhận vào.
 */

export { formatDateVi } from '@/lib/vi-date';

export type MenuItem = {
	name: string;
	price?: string;
	note?: string;
	/** Món anh định gọi / món nên thử — hiển thị nổi bật */
	pick?: boolean;
};

export type MenuSection = {
	title: string;
	items: MenuItem[];
};

/** Ảnh trong gallery. w/h là kích thước thật, dùng để giữ khung ảnh không bị nhảy khi tải. */
export type GalleryPhoto = {
	src: string;
	w: number;
	h: number;
	alt: string;
};

export type Place = {
	/** Dùng để liên kết timeline -> địa điểm */
	id: string;
	name: string;
	/** Ví dụ: "Nhà hàng", "Quán cà phê", "Xem phim" */
	kind: string;
	address?: string;
	/** Link Google Maps */
	mapUrl?: string;
	description?: string;
	photos?: GalleryPhoto[];
	/** Nguồn / giấy phép ảnh, hiển thị nhỏ dưới gallery */
	photoCredit?: string;
	menu?: MenuSection[];
	/** Ghi chú về menu: nguồn, giá chưa gồm VAT... */
	menuNote?: string;
	/** Các thông tin nhỏ: giờ mở cửa, giá, đạo diễn... */
	facts?: { label: string; value: string }[];
};

export type TimelineStep = {
	/** "18:00", hoặc chữ như "Sau đó" nếu chưa có giờ cụ thể */
	time: string;
	/** Giờ kết thúc nếu có, "17:55" */
	endTime?: string;
	title: string;
	description?: string;
	/** id của một Place ở trên, nếu bước này diễn ra ở đó */
	placeId?: string;
};

export type ReviewEntry = {
	author: string;
	text: string;
	/** Ngày viết, YYYY-MM-DD */
	writtenAt?: string;
};

export type Review = {
	/** 1–5, đánh giá chung của cả buổi */
	rating?: number;
	/** Một câu tóm tắt buổi hẹn */
	headline?: string;
	entries: ReviewEntry[];
	/** Ảnh chụp trong buổi hẹn */
	photos?: string[];
};

/**
 * Opening scene: màn hình mở đầu toàn trang trước khi vào lời mời. Mỗi buổi hẹn chọn một `scene`.
 * Muốn thêm scene mới (ví dụ 'sunrise', 'cinema'): tạo component Backdrop trong
 * src/components/dates/opening/, đăng ký trong SCENES ở opening-scene.tsx, rồi thêm id vào đây.
 */
export type OpeningSceneId = 'christmas';

export type OpeningConfig = {
	scene: OpeningSceneId;
	/** Dòng nhỏ phía trên, ví dụ dịp của buổi hẹn */
	eyebrow?: string;
	/** Dòng lớn ở giữa màn hình */
	title: string;
	subtitle?: string;
	/** Chữ trên nút vào trang, mặc định "Mở lời mời" */
	cta?: string;
};

export type DatePlan = {
	slug: string;
	title: string;
	/** Câu rủ rê hiển thị to nhất ở hero */
	invitation: string;
	/** Dịp của buổi hẹn, hiện trên hero thay cho chữ "Lời mời". Ví dụ "Kỷ niệm 3 tháng" */
	occasion?: string;
	/** Màn hình mở đầu khi vào trang (khác nhau cho từng buổi hẹn). Bỏ trống thì vào thẳng trang */
	opening?: OpeningConfig;
	/** YYYY-MM-DD (giờ Việt Nam) */
	date: string;
	/** "07:00" */
	startTime: string;
	endTime?: string;
	/** Ảnh cover trong /public. Bỏ trống sẽ dùng nền gradient */
	cover?: string;
	/** Đoạn mở đầu, viết như đang nói với em */
	intro: string[];
	/** Điểm hẹn gặp nhau */
	meetup?: { where: string; note?: string; mapUrl?: string };
	timeline: TimelineStep[];
	places: Place[];
	/** Lưu ý: mặc gì, mang gì, thời tiết... */
	notes?: string[];
	review?: Review;
};

const mapSearch = (query: string) =>
	`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const DATES: DatePlan[] = [
	{
		slug: 'mot-ngay-o-sai-gon',
		title: 'Kỷ niệm 3 tháng, một ngày chỉ có hai đứa mình',
		invitation: 'Mừng 3 tháng của mình, đi chơi cả ngày với anh nhé?',
		occasion: 'Kỷ niệm 3 tháng · 5/12',
		opening: {
			scene: 'christmas',
			eyebrow: 'Kỷ niệm 3 tháng · 5/12',
			title: 'Giáng sinh đang đến gần',
			subtitle: 'Nhưng trước hết, anh có một lời mời dành riêng cho em.',
			cta: 'Mở lời mời',
		},
		date: '2026-12-06',
		startTime: '15:00',
		intro: [
			'Ngày 5/12 là tròn 3 tháng của mình. Anh muốn dành buổi chiều và cả buổi tối 6/12 cho riêng em để ăn mừng: cùng nhau làm vòng charm, chụp photobooth, ăn tối với một ly vang, rồi đi dạo ăn vặt tới khi nào em mỏi chân thì thôi.',
			'Mọi thứ anh đã sắp xếp sẵn. Em chỉ cần mang theo tâm trạng vui thôi.',
		],
		meetup: {
			where: 'xoxo.saigon, 15:00 chiều',
			note: 'Anh sẽ nhắn em trước khi tới.',
			mapUrl: mapSearch('xoxo.saigon'),
		},
		timeline: [
			{
				time: '15:00',
				title: 'Làm vòng charm Ý tại xoxo.saigon',
				description: 'Hai đứa tự chọn từng hạt charm, làm một chiếc vòng chỉ mình có.',
				placeId: 'xoxo',
			},
			{
				time: '16:30',
				title: 'Đi chụp photobooth',
				description: 'Vài dải ảnh nhỏ để giữ lại khoảnh khắc 3 tháng của mình.',
			},
			{
				time: '18:45',
				title: 'Ăn tối tại Mars & Venus',
				description: 'Một bữa tối ấm cúng, nâng ly cho 3 tháng của mình.',
				placeId: 'mar-venus',
			},
			{
				time: '20:30',
				title: 'Đi dạo, ăn vặt',
				description: 'Đi dạo phố, ăn vặt, uống trà sữa, ăn kem... thấy gì ngon thì ghé.',
			},
		],
		places: [
			{
				id: 'xoxo',
				name: 'xoxo.saigon',
				kind: 'Làm vòng charm',
				mapUrl: mapSearch('xoxo.saigon'),
				description:
					'Mình sẽ cùng nhau chọn charm và làm vòng charm Ý, mỗi người một chiếc, làm kỷ niệm cho 3 tháng.',
				facts: [{ label: 'Giờ mình đến', value: '15:00' }],
			},
			{
				id: 'mar-venus',
				name: 'Mars & Venus',
				kind: 'Nhà hàng',
				address: '176/9 Lê Văn Sỹ, TP. Hồ Chí Minh',
				mapUrl: mapSearch('Mars & Venus, 176/9 Lê Văn Sỹ, Hồ Chí Minh'),
				description: 'Bữa tối của mình tối nay, ngồi nói chuyện thật lâu bên ly vang.',
				facts: [
					{ label: 'Giờ mở cửa', value: 'Từ 17:00' },
					{ label: 'Website', value: 'marsvenus.vn' },
					{ label: 'Giờ mình đến', value: '18:45' },
				],
			},
		],
		notes: [
			'Buổi tối mình đi dạo và ăn vặt, em mang giày thoải mái nhé.',
			'Mình có chụp photobooth, em cứ diện thật xinh nha.',
		],
		// Sau buổi hẹn, bỏ comment và điền cảm nhận:
		// review: {
		// 	rating: 5,
		// 	headline: 'Một ngày thật đáng nhớ',
		// 	entries: [{ author: 'Anh', text: '...', writtenAt: '2026-12-07' }],
		// 	photos: [],
		// },
	},
];

export function getDate(slug: string) {
	return DATES.find(d => d.slug === slug);
}

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD */
export function todayInVietnam() {
	return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
}

export function isPast(plan: DatePlan) {
	return plan.date < todayInVietnam();
}

/** Sắp xếp: buổi sắp tới lên trước, đã qua xuống sau (mới nhất trước) */
export function sortedDates() {
	const upcoming = DATES.filter(d => !isPast(d)).sort((a, b) => a.date.localeCompare(b.date));
	const past = DATES.filter(isPast).sort((a, b) => b.date.localeCompare(a.date));
	return [...upcoming, ...past];
}
