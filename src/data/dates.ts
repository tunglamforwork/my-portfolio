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

const DIR = '/dates/mot-ngay-o-sai-gon';
const photo = (file: string, w: number, h: number, alt: string): GalleryPhoto => ({
	src: `${DIR}/${file}.jpg`,
	w,
	h,
	alt,
});

const MAP_PALACE =
	'https://www.google.com/maps/search/?api=1&query=Dinh+%C4%90%E1%BB%99c+L%E1%BA%ADp+135+Nam+K%E1%BB%B3+Kh%E1%BB%9Fi+Ngh%C4%A9a+TP+H%E1%BB%93+Ch%C3%AD+Minh';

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
		startTime: '07:00',
		intro: [
			'Ngày 5/12 là tròn 3 tháng của mình. Anh muốn dành trọn ngày 6/12 cho riêng em để ăn mừng: sáng ngồi cà phê bệt, chiều xem phim, tối ăn một bữa thật ngon, rồi đi dạo phố và chạy xe quanh thành phố.',
			'Mọi thứ anh đã sắp xếp sẵn. Em chỉ cần mang theo tâm trạng vui thôi.',
		],
		meetup: {
			where: 'Cà phê bệt ở Dinh Độc Lập, 7:00 sáng',
			note: 'Anh sẽ nhắn em trước khi tới.',
			mapUrl: MAP_PALACE,
		},
		timeline: [
			{
				time: '07:00',
				title: 'Cà phê bệt ở Dinh Độc Lập',
				description: 'Một buổi sáng chậm rãi: ngồi bệt, uống cà phê, ngắm thành phố thức dậy.',
				placeId: 'cafe-bet',
			},
			{
				time: '15:25',
				endTime: '17:55',
				title: 'Xem phim Trại giam hạnh phúc',
				description: 'Một bộ phim hài, nhiều cảm xúc cho buổi chiều.',
				placeId: 'movie',
			},
			{
				time: '18:30',
				title: 'Ăn tối tại NOIRE Dining & Cafe',
				description: 'Một bữa tối yên tĩnh, ngồi nói chuyện thật lâu.',
				placeId: 'noire',
			},
			{
				time: '20:00',
				title: 'Ghé Nhà thờ Đức Bà',
				description: 'Dừng trước nhà thờ chụp vài tấm ảnh.',
				placeId: 'nha-tho-duc-ba',
			},
			{
				time: 'Tiếp theo',
				title: 'Dạo phố đi bộ Nguyễn Huệ',
				description: 'Đi bộ thong thả, ngắm đèn và người.',
			},
			{
				time: 'Sau đó',
				title: 'Chạy xe máy quanh thành phố',
				description: 'Mình lượn một vòng Sài Gòn về đêm, thấy chỗ nào đẹp thì dừng lại.',
			},
		],
		places: [
			{
				id: 'cafe-bet',
				name: 'Cà phê bệt, Dinh Độc Lập',
				kind: 'Cà phê',
				address: '135 Nam Kỳ Khởi Nghĩa, TP. Hồ Chí Minh',
				mapUrl: MAP_PALACE,
				description:
					'Buổi sáng mình ngồi bệt uống cà phê quanh khu vực Dinh Độc Lập, không cần bàn ghế, chỉ cần hai ly cà phê và nhiều chuyện để kể.',
				photos: [
					photo('palace-2', 1200, 595, 'Bãi cỏ trước Dinh Độc Lập'),
					photo('palace-3', 1200, 667, 'Sân thượng Dinh Độc Lập'),
				],
				photoCredit: 'Ảnh: Diego Delso (CC BY-SA 3.0), qua Wikimedia Commons',
			},
			{
				id: 'movie',
				name: 'Trại giam hạnh phúc',
				kind: 'Xem phim',
				description:
					'Phúc, một giáo viên hiền lành, vì cứu em gái mà phải vào tù. Giữa cuộc sống khắc nghiệt sau song sắt, sự tử tế của anh dần thay đổi cả người quản giáo nguyên tắc lẫn những phạm nhân khác.',
				photos: [photo('movie-poster', 750, 500, 'Poster phim Trại giam hạnh phúc')],
				photoCredit: 'Poster: Galaxy Cinema',
				facts: [
					{ label: 'Suất chiếu', value: '15:25 – 17:55' },
					{ label: 'Thể loại', value: 'Hài, Gia đình, Tâm lý' },
					{ label: 'Đạo diễn', value: 'Trung Lùn' },
					{
						label: 'Diễn viên',
						value: 'Tuấn Trần, Ma Ran Đô, Lương Thế Thành, Sally Hồng Anh',
					},
					{ label: 'Khởi chiếu', value: '20/11/2026' },
				],
			},
			{
				id: 'noire',
				name: 'NOIRE Dining & Cafe',
				kind: 'Nhà hàng',
				address: '1bis Phạm Ngọc Thạch, phường Sài Gòn, TP. Hồ Chí Minh',
				mapUrl: 'https://www.google.com/maps/search/?api=1&query=10.781408,106.69692',
				description:
					'Nhà hàng kết hợp hương vị Á Đông đương đại với ẩm thực phương Tây, không gian xanh lục sang trọng, có chỗ ngồi trong nhà lẫn ngoài trời. Anh muốn tối nay mình ăn ở đây.',
				photos: [
					photo('noire-bar', 1000, 1000, 'Quầy bar xanh lục của NOIRE'),
					photo('noire-dishes', 1000, 1000, 'Các món ăn trên bàn'),
					photo('noire-night', 1000, 750, 'Mặt tiền NOIRE buổi tối'),
					photo('noire-dinner-for-two', 1000, 688, 'Bàn ăn tối với vang'),
					photo('noire-window', 1000, 1000, 'Chỗ ngồi cạnh cửa sổ'),
					photo('noire-scallop-pasta', 1000, 667, 'Mì đen với sò điệp'),
					photo('noire-grill', 1000, 750, 'Đĩa hải sản và thịt nướng'),
					photo('noire-sign', 1000, 750, 'Biển hiệu NOIRE'),
					photo('noire-patio', 1000, 589, 'Khu ngoài trời'),
					photo('noire-salad', 1000, 1000, 'Salad tươi'),
					photo('noire-hall', 1000, 750, 'Không gian bên trong'),
					photo('noire-steak', 768, 1024, 'Bò bít tết'),
					photo('noire-panna-cotta', 768, 1024, 'Panna cotta lá dứa'),
					photo('noire-drink', 900, 1200, 'Đồ uống'),
				],
				photoCredit: 'Ảnh: Tripadvisor, DiningCity',
				facts: [
					{ label: 'Giờ mở cửa', value: '07:00 – 22:00' },
					{ label: 'Ẩm thực', value: 'Á – Âu giao thoa' },
					{ label: 'Hotline', value: '09 161 606 99' },
					{ label: 'Giờ mình đến', value: '18:30' },
				],
				menuNote:
					'Menu tham khảo từ Tripadvisor và DiningCity, có thể thay đổi. Set tối là chương trình Vietnam Restaurant Week 2026, chỉ đặt theo cặp 2 khách (700.000đ++ cho 2 người), chưa gồm 8% VAT và 5% phí dịch vụ.',
				menu: [
					{
						title: 'Set tối 350.000đ/người · Khai vị (chọn 1)',
						items: [
							{ name: 'Pâté gan vịt ăn kèm bánh mì sourdough' },
							{ name: 'Salad tôm và củ hồi' },
						],
					},
					{
						title: 'Set tối · Món chính (chọn 1)',
						items: [
							{ name: 'Bò bít tết Aukobe sốt rượu vang đỏ' },
							{ name: 'Sườn heo BBQ sous vide kèm khoai lang' },
						],
					},
					{
						title: 'Set tối · Tráng miệng',
						items: [{ name: 'Panna cotta lá dứa', note: 'Mỗi người một phần' }],
					},
					{
						title: 'Set tối · Đồ uống (chọn 1)',
						items: [
							{ name: 'Vang trắng Paso Fino Sauvignon Blanc' },
							{ name: 'Vang đỏ Paso Fino Cabernet Sauvignon' },
							{
								name: 'Midnight Blossom (mocktail)',
								note: 'Trà xanh hoa nhài, hoa đậu biếc, vải, yuzu',
							},
						],
					},
					{
						title: 'Món chính nổi bật',
						items: [
							{ name: 'Bò bọc bánh ngàn lớp Wellington', note: 'Theo giới thiệu của nhà hàng' },
							{ name: 'Thăn ngoại bò Angus' },
							{ name: 'Vịt ủ khô' },
						],
					},
					{
						title: 'Món Việt',
						items: [
							{ name: 'Phở bò', price: '170.000đ', note: 'Nạm, gầu, bò viên' },
							{ name: 'Phở sườn bò', price: '230.000đ' },
							{ name: 'Cơm tấm sườn nướng', price: '170.000đ', note: 'Kèm trứng ốp la' },
						],
					},
					{
						title: 'Món Tây',
						items: [
							{ name: 'Cá hồi hun khói trên bánh sourdough', price: '190.000đ' },
							{ name: 'Bánh mì sourdough nấm nướng và ricotta', price: '110.000đ' },
						],
					},
				],
			},
			{
				id: 'nha-tho-duc-ba',
				name: 'Nhà thờ Đức Bà Sài Gòn',
				kind: 'Điểm dừng chân',
				address: '01 Công xã Paris, phường Sài Gòn, TP. Hồ Chí Minh',
				mapUrl:
					'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+th%E1%BB%9D+%C4%90%E1%BB%A9c+B%C3%A0+S%C3%A0i+G%C3%B2n',
				description:
					'Mình ghé trước nhà thờ chụp vài tấm ảnh rồi đi tiếp, sang phố đi bộ Nguyễn Huệ.',
				photos: [
					photo('cathedral-night', 1200, 900, 'Nhà thờ Đức Bà về đêm'),
					photo('cathedral-1', 1200, 1004, 'Nhà thờ Đức Bà'),
					photo('cathedral-3', 1200, 992, 'Nhà thờ Đức Bà và tượng Đức Mẹ'),
				],
				photoCredit:
					'Ảnh: Wikimedia Commons (Chauduyan, public domain; Steffen Schmitz, CC BY-SA 4.0; Diego Delso, CC BY-SA 3.0)',
			},
		],
		notes: [
			'Tối mình chạy xe quanh thành phố, em mang theo áo khoác mỏng nhé.',
			'Buổi sáng ngồi ngoài trời, em nhớ mang nón hoặc kem chống nắng.',
			'Mình sẽ dạo bộ ở phố Nguyễn Huệ, em mang giày thoải mái nhé.',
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
