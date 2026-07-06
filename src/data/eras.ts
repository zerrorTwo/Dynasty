export type Era = {
  id: string;
  index: string;
  seal: string;
  name: string;
  period: string;
  drop: string;
  summary: string;
  capital: string;
  figure: string;
  milestone: string;
  quote?: string;
  quoteAuthor?: string;
  image: string;
  imageCaption: string;
  accent?: string;
};

export const eras: Era[] = [
  {
    id: "hong-bang",
    index: "I",
    seal: "雄",
    name: "Hồng Bàng · Văn Lang",
    period: "≈ 2879 – 258 TCN",
    drop: "T",
    summary:
      "Theo huyền sử, Kinh Dương Vương lập nước Xích Quỷ, truyền ngôi cho Lạc Long Quân và Âu Cơ sinh trăm trứng, mở ra dòng giống Tiên Rồng. Các Vua Hùng dựng nước Văn Lang chia làm mười lăm bộ, đóng đô ở Phong Châu, đặt nền móng cho nền văn minh lúa nước và văn hóa Đông Sơn với trống đồng vang danh.",
    capital: "Phong Châu",
    figure: "Các Vua Hùng",
    milestone: "Dựng nước Văn Lang",
    quote: "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng ba.",
    quoteAuthor: "Ca dao",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cổng_đền_Hùng_(Phú_Thọ).jpg?width=1000",
    imageCaption: "Trống đồng Đông Sơn — biểu tượng thời Hùng Vương",
  },
  {
    id: "au-lac",
    index: "II",
    seal: "甌",
    name: "An Dương Vương · Âu Lạc",
    period: "257 – 208 TCN",
    drop: "T",
    summary:
      "Thục Phán đánh bại Hùng Vương cuối cùng, hợp nhất người Âu Việt và Lạc Việt thành nước Âu Lạc, dời đô về Cổ Loa. Thành Cổ Loa hình xoắn ốc chín vòng và nỏ thần Kim Quy trở thành biểu tượng của kỹ nghệ quân sự thời cổ, cho tới khi Triệu Đà dùng kế Trọng Thủy – Mỵ Châu, khiến giang sơn rơi vào tay ngoại bang.",
    capital: "Cổ Loa",
    figure: "An Dương Vương",
    milestone: "Xây thành Cổ Loa",
    quote: "Nỏ thần vô ý trao tay giặc, nên nỗi cơ đồ đắm biển sâu.",
    quoteAuthor: "Tản Đà",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/An_Duong_Vuong_Temple_Co_Loa_Golden_Turtle_Magic_Crossbow.jpg?width=1000",
    imageCaption: "Đền thờ An Dương Vương trong khu di tích Cổ Loa",
  },
  {
    id: "bac-thuoc",
    index: "III",
    seal: "抗",
    name: "Ngàn năm Bắc thuộc",
    period: "179 TCN – 938",
    drop: "M",
    summary:
      "Trải hơn một thiên niên kỷ dưới ách các triều Hán, Đường, dân Việt vẫn giữ tiếng nói, phong tục và không ngừng khởi nghĩa: Hai Bà Trưng phất cờ ở Mê Linh, Bà Triệu cưỡi voi đánh giặc Ngô, Lý Bí lập nước Vạn Xuân, Mai Hắc Đế và Phùng Hưng nối tiếp. Khát vọng độc lập âm ỉ suốt ngàn năm chờ ngày bùng nổ trên sông Bạch Đằng.",
    capital: "Long Biên · Tống Bình",
    figure: "Hai Bà Trưng · Lý Nam Đế",
    milestone: "Khởi nghĩa liên tục",
    quote: "Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ, chém cá kình ở biển Đông.",
    quoteAuthor: "Bà Triệu",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hai_Bà_Trưng_Temple,_Hanoi.JPG?width=1000",
    imageCaption: "Hai Bà Trưng cưỡi voi khởi nghĩa ở Mê Linh",
  },
  {
    id: "ngo-dinh-le",
    index: "IV",
    seal: "獨",
    name: "Ngô · Đinh · Tiền Lê",
    period: "939 – 1009",
    drop: "N",
    summary:
      "Năm 938, Ngô Quyền đại phá quân Nam Hán trên sông Bạch Đằng bằng trận địa cọc, chấm dứt ngàn năm Bắc thuộc và xưng vương ở Cổ Loa. Đinh Bộ Lĩnh dẹp Loạn Mười Hai Sứ Quân, đặt quốc hiệu Đại Cồ Việt, đóng đô Hoa Lư. Lê Đại Hành phá Tống, bình Chiêm, giữ vững nền độc lập non trẻ trước khi trao vận nước cho họ Lý.",
    capital: "Hoa Lư",
    figure: "Ngô Quyền · Đinh Tiên Hoàng",
    milestone: "Bạch Đằng 938",
    quote: "Đằng giang tự cổ huyết do hồng — sông Đằng từ xưa máu vẫn đỏ.",
    quoteAuthor: "Giang Văn Minh",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tượng_Ngô_Quyền.jpg?width=1000",
    imageCaption: "Tượng Ngô Quyền — đánh tan quân Nam Hán trên sông Bạch Đằng",
  },
  {
    id: "ly",
    index: "V",
    seal: "李",
    name: "Nhà Lý",
    period: "1010 – 1225",
    drop: "N",
    summary:
      "Lý Công Uẩn dời đô từ Hoa Lư ra Thăng Long năm 1010, mở kỷ nguyên văn trị rực rỡ. Nhà Lý lập Quốc Tử Giám, mở khoa thi Nho học đầu tiên, xây Văn Miếu, dựng chùa Một Cột. Lý Thường Kiệt chủ động phá Tống bên sông Như Nguyệt với bài thơ thần \"Nam quốc sơn hà\" — bản tuyên ngôn độc lập đầu tiên của Đại Việt.",
    capital: "Thăng Long",
    figure: "Lý Thái Tổ · Lý Thường Kiệt",
    milestone: "Dời đô Thăng Long",
    quote: "Nam quốc sơn hà Nam đế cư, tiệt nhiên định phận tại thiên thư.",
    quoteAuthor: "Lý Thường Kiệt",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ly_Thai_To_statue.jpg?width=1000",
    imageCaption: "Chùa Một Cột giữa hồ sen — kinh đô Thăng Long",
  },
  {
    id: "tran",
    index: "VI",
    seal: "陳",
    name: "Nhà Trần",
    period: "1225 – 1400",
    drop: "B",
    summary:
      "Ba lần đánh bại vó ngựa Mông – Nguyên đang tung hoành khắp Á – Âu, nhà Trần viết nên trang sử oai hùng nhất của dân tộc. Hội nghị Diên Hồng, Hịch tướng sĩ của Trần Hưng Đạo, chiến thắng Bạch Đằng 1288 với cọc gỗ Yết Kiêu. Bên cạnh võ công là hào khí Đông A, thiền phái Trúc Lâm của Trần Nhân Tông và chữ Nôm được đề cao.",
    capital: "Thăng Long",
    figure: "Trần Hưng Đạo · Trần Nhân Tông",
    milestone: "Ba lần thắng Nguyên Mông",
    quote: "Đánh! — hai vạn bô lão điện Diên Hồng đồng thanh.",
    quoteAuthor: "Sử ký",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tran_Hung_Dao_statue.JPG?width=1000",
    imageCaption: "Chân dung Hưng Đạo Vương Trần Quốc Tuấn — danh tướng nhà Trần",
  },
  {
    id: "ho",
    index: "VII",
    seal: "胡",
    name: "Nhà Hồ",
    period: "1400 – 1407",
    drop: "H",
    summary:
      "Hồ Quý Ly cướp ngôi nhà Trần, đổi quốc hiệu Đại Ngu, dời đô về Tây Đô (Thành Nhà Hồ – Thanh Hóa). Ông ban hành nhiều cải cách táo bạo: phát hành tiền giấy đầu tiên, hạn điền, hạn nô, mở khoa cử theo hướng thực học. Nhưng lòng dân chưa thuận, quân Minh xâm lược, cha con Hồ Quý Ly bị bắt, mở đầu hai mươi năm đô hộ tàn khốc của nhà Minh.",
    capital: "Tây Đô (Thanh Hóa)",
    figure: "Hồ Quý Ly",
    milestone: "Cải cách & thất thủ",
    quote: "Chính sự phiền hà, để trong nước lòng dân oán hận.",
    quoteAuthor: "Đại Việt sử ký toàn thư",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cổng_Nam.jpg?width=1000",
    imageCaption: "Cổng đá Thành Nhà Hồ — Tây Đô Thanh Hóa",
  },
  {
    id: "bac-thuoc-4",
    index: "VIII",
    seal: "抗",
    name: "Bắc thuộc lần 4 · Nhà Hậu Trần",
    period: "1407 – 1427",
    drop: "N",
    summary:
      "Năm 1407, quân Minh lấy cớ \"phù Trần diệt Hồ\" tràn vào Đại Ngu, cha con Hồ Quý Ly bị bắt. Nhà Minh đổi nước ta thành quận Giao Chỉ, áp đặt chính sách đồng hóa tàn bạo. Nhà Hậu Trần do Trần Ngỗi và Trần Quý Khoáng nổi dậy kháng cự nhưng thất bại. Năm 1418, Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn, cùng Nguyễn Trãi mười năm nếm mật nằm gai, từng bước đánh bại quân Minh. Chiến thắng Chi Lăng – Xương Giang 1427 buộc Vương Thông rút quân, mở đường cho nền độc lập mới.",
    capital: "Đông Quan (Hà Nội)",
    figure: "Lê Lợi · Nguyễn Trãi",
    milestone: "Khởi nghĩa Lam Sơn",
    quote: "Đánh một trận sạch không kình ngạc, đánh hai trận tan tác chim muông.",
    quoteAuthor: "Nguyễn Trãi — Bình Ngô đại cáo",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Le_Loi_statue.JPG?width=1000",
    imageCaption: "Tượng đài Lê Lợi — lãnh tụ khởi nghĩa Lam Sơn chống quân Minh",
  },
  {
    id: "hau-le",
    index: "IX",
    seal: "黎",
    name: "Nhà Hậu Lê",
    period: "1428 – 1789",
    drop: "S",
    summary:
      "Sau khi đuổi sạch giặc Minh, Lê Lợi lên ngôi, lập nên nhà Hậu Lê, ban Bình Ngô đại cáo — áng thiên cổ hùng văn. Thời Lê Thánh Tông đạt đỉnh cao với bộ luật Hồng Đức, bản đồ Hồng Đức, nền Nho học và văn hóa rực rỡ, đưa Đại Việt vào thời kỳ thịnh trị bậc nhất lịch sử phong kiến. Về sau, nhà Lê trung hưng suy yếu, thực quyền lọt vào tay chúa Trịnh ở Đàng Ngoài và chúa Nguyễn ở Đàng Trong.",
    capital: "Đông Kinh (Thăng Long)",
    figure: "Lê Thái Tổ · Lê Thánh Tông",
    milestone: "Luật Hồng Đức",
    quote: "Việc nhân nghĩa cốt ở yên dân, quân điếu phạt trước lo trừ bạo.",
    quoteAuthor: "Nguyễn Trãi — Bình Ngô đại cáo",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Lê_Lợi.jpg?width=1000",
    imageCaption: "Văn Miếu Quốc Tử Giám — trường đại học đầu tiên của Đại Việt",
  },
  {
    id: "mac-trinh-nguyen",
    index: "X",
    seal: "分",
    name: "Mạc · Trịnh – Nguyễn phân tranh",
    period: "1527 – 1777",
    drop: "S",
    summary:
      "Mạc Đăng Dung soán ngôi nhà Lê, mở ra thời Nam – Bắc triều. Sau đó đất nước bị chia đôi bởi sông Gianh: chúa Trịnh phò Lê ở Đàng Ngoài, chúa Nguyễn mở cõi Đàng Trong. Bảy lần Trịnh – Nguyễn đại chiến bất phân thắng bại. Cùng lúc, các chúa Nguyễn tiếp tục Nam tiến, sáp nhập Champa, khai phá đồng bằng sông Cửu Long, đặt nền cho hình hài đất nước hôm nay.",
    capital: "Thăng Long · Phú Xuân",
    figure: "Mạc Đăng Dung · Nguyễn Hoàng",
    milestone: "Nam tiến mở cõi",
    quote: "Từ Đèo Ngang trở vào, đất ấy có thể dung thân muôn đời.",
    quoteAuthor: "Nguyễn Bỉnh Khiêm dặn Nguyễn Hoàng",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nguyen_hoang.jpg?width=1000",
    imageCaption: "Bản đồ Đại Việt năm 1650 — thời kỳ Trịnh Nguyễn phân tranh",
  },
  {
    id: "tay-son",
    index: "XI",
    seal: "西",
    name: "Nhà Tây Sơn",
    period: "1778 – 1802",
    drop: "T",
    summary:
      "Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ khởi nghĩa ở đất Tây Sơn, lật đổ cả chúa Nguyễn lẫn chúa Trịnh, chấm dứt cảnh chia cắt. Quang Trung Nguyễn Huệ đánh tan năm vạn quân Xiêm ở Rạch Gầm – Xoài Mút, rồi hành quân thần tốc ra Bắc, đại phá hai mươi chín vạn quân Thanh trong trận Ngọc Hồi – Đống Đa xuân Kỷ Dậu 1789. Tiếc thay ông đột ngột băng hà, cơ nghiệp Tây Sơn tan vỡ.",
    capital: "Phú Xuân",
    figure: "Quang Trung – Nguyễn Huệ",
    milestone: "Ngọc Hồi – Đống Đa 1789",
    quote: "Đánh cho sử tri Nam quốc anh hùng chi hữu chủ.",
    quoteAuthor: "Quang Trung",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Quang_Trung_Nguyễn_Huệ,_Gò_Đống_Đa.JPG?width=1000",
    imageCaption: "Tượng đài Quang Trung Nguyễn Huệ — người anh hùng áo vải cờ đào",
  },
  {
    id: "nguyen",
    index: "XII",
    seal: "阮",
    name: "Nhà Nguyễn",
    period: "1802 – 1945",
    drop: "N",
    summary:
      "Nguyễn Ánh đánh bại Tây Sơn, lên ngôi Gia Long, đặt quốc hiệu Việt Nam, chọn Phú Xuân – Huế làm kinh đô, hoàn tất bản đồ chữ S trải từ Mục Nam Quan tới mũi Cà Mau. Thời Minh Mạng đạt cực thịnh với bộ máy quan chế và hoàng thành đồ sộ. Nửa sau thế kỷ XIX, thực dân Pháp nổ súng ở Đà Nẵng, biến Việt Nam thành xứ bảo hộ. Tháng Tám 1945, Bảo Đại thoái vị tại Ngọ Môn, khép lại gần một nghìn năm quân chủ Việt.",
    capital: "Phú Xuân – Huế",
    figure: "Gia Long · Minh Mạng · Bảo Đại",
    milestone: "Thống nhất & kết thúc quân chủ",
    quote: "Trẫm muốn làm dân một nước tự do, hơn làm vua một nước bị trị.",
    quoteAuthor: "Bảo Đại, 1945",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Emperor_Gia_Long.jpg?width=1000",
    imageCaption: "Hoàng thành Huế — kinh đô cuối cùng của chế độ quân chủ Việt",
  },
];
