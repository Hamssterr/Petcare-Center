export type Categories =
  | "Tất cả"
  | "Giường ngủ"
  | "Vệ sinh"
  | "Mỹ phẩm"
  | "Thức ăn";

export const CATEGORY_LIST: Categories[] = [
  "Tất cả",
  "Giường ngủ",
  "Vệ sinh",
  "Mỹ phẩm",
  "Thức ăn",
];

export interface IProductVariant {
  size: "Size S" | "Size M" | "Size L";
  price: number;
  stock: number;
}

export type SortOptionCode = "default" | "newest" | "price-asc" | "price-desc";

export interface ISortOption {
  code: SortOptionCode;
  label: string;
}

export const SORT_OPTIONS: ISortOption[] = [
  { code: "default", label: "Mặc định" },
  { code: "newest", label: "Sản phẩm mới" },
  { code: "price-asc", label: "Giá thấp đến cao" },
  { code: "price-desc", label: "Giá cao đến thấp" },
];

export interface IProduct {
  id: number;
  name: string;
  brand?: string;
  petType?: string;
  price: number;
  category: Categories;
  image?: string;
  description?: string;
  usageInstructions?: string;
  variants?: IProductVariant[];
  isNew: boolean;
}

export const mockProducts: IProduct[] = [
  // ==================== DANH MỤC: GIƯỜNG NGỦ (5 sản phẩm) ====================
  {
    id: 1,
    name: "Giường Nệm Nhung Khủng Long Ấm Áp",
    brand: "Pet Luxury",
    petType: "Chó & Mèo",
    price: 350000,
    category: "Giường ngủ",
    image:
      "https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=800&auto=format&fit=crop",
    description:
      "Giường nệm hình khủng long bọc nhung siêu mềm mại. Thiết kế ôm trọn cơ thể giúp thú cưng cảm thấy an toàn và có giấc ngủ sâu hơn. Lõi bông PP kháng khuẩn đàn hồi cao không lo xẹp lún.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Vỗ nhẹ đều xung quanh đệm sau khi khui bọc hút chân không để bông phồng đều.\n- Nên vệ sinh hút bụi hàng tuần và giặt toàn bộ đệm sau 2-3 tuần sử dụng.",
    isNew: true,
    variants: [
      { size: "Size S", price: 350000, stock: 15 },
      { size: "Size M", price: 450000, stock: 12 },
      { size: "Size L", price: 550000, stock: 8 },
    ],
  },
  {
    id: 2,
    name: "Ổ Đệm Bông Hình Tròn Sợi Chuối Cảm Giác Mát",
    brand: "SummerVibe",
    petType: "Chó & Mèo",
    price: 280000,
    category: "Giường ngủ",
    image:
      "https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=800&auto=format&fit=crop",
    description:
      "Phù hợp cho mùa hè oi bức. Mặt đệm lót chiếu điều hòa dệt từ sợi tự nhiên mát mẻ, thành đệm bọc vải thô thoáng khí, đế chống trượt Oxford chắc chắn.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Lau sạch mặt chiếu bằng khăn ẩm hàng ngày.\n- Có thể tháo rời ruột bông bên trong để giặt sạch vỏ ngoài bằng máy giặt.",
    isNew: false,
    variants: [
      { size: "Size S", price: 280000, stock: 20 },
      { size: "Size M", price: 360000, stock: 15 },
      { size: "Size L", price: 440000, stock: 0 },
    ],
  },
  {
    id: 3,
    name: "Võng Treo Cửa Sổ Ngắm Cảnh Cho Mèo",
    brand: "CatJoy",
    petType: "Mèo",
    price: 195000,
    category: "Giường ngủ",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=800&auto=format&fit=crop",
    description:
      "Giúp mèo thỏa mãn sở thích leo trèo và sưởi nắng. Hệ thống cốc hút chân không chịu lực siêu chắc chắn lên tới 15kg, khung thép không gỉ gia cố an toàn.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Lau sạch bề mặt kính trước khi dính cốc hút.\n- Ngâm cốc hút vào nước ấm 60 độ C trong 5 phút nếu muốn tăng độ bám dính cực đại.",
    isNew: true,
    variants: [
      { size: "Size S", price: 195000, stock: 30 },
      { size: "Size M", price: 250000, stock: 10 },
    ],
  },
  {
    id: 4,
    name: "Nhà Cây Gỗ Cat Tree Đa Năng",
    brand: "Paws & Claws",
    petType: "Mèo",
    price: 850000,
    category: "Giường ngủ",
    image:
      "https://images.unsplash.com/photo-1545249390-6bdfa286032f?q=80&w=800&auto=format&fit=crop",
    description:
      "Tích hợp ổ ngủ kín đáo, võng treo bồng bềnh và các cột quấn dây thừng sisal tự nhiên cho mèo cào móng giải tỏa stress, hạn chế cào phá đồ đạc trong nhà.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Lắp ráp theo sơ đồ bản vẽ đi kèm đóng chặt các khớp ốc.\n- Đặt sản phẩm ở góc tường hoặc gần cửa sổ để tạo độ vững chãi tốt nhất.",
    isNew: false,
    variants: [
      { size: "Size M", price: 850000, stock: 5 },
      { size: "Size L", price: 1200000, stock: 3 },
    ],
  },
  {
    id: 5,
    name: "Đệm Nệm Sợi Orthopedic Công Thái Học chống Đau Khớp",
    brand: "DoctorPet",
    petType: "Chó",
    price: 490000,
    category: "Giường ngủ",
    image:
      "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?q=80&w=800&auto=format&fit=crop",
    description:
      "Sử dụng lõi cao su non (Memory Foam) phân tán đều trọng lượng cơ thể, nâng đỡ hệ xương khớp tối đa. Rất khuyên dùng cho các chú chó già hoặc giống chó lớn.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Tránh phơi lõi cao su non trực tiếp dưới ánh nắng mặt trời gắt.\n- Vỏ đệm có khóa kéo tháo rời tiện lợi, có thể giặt máy.",
    isNew: false,
    variants: [
      { size: "Size M", price: 490000, stock: 12 },
      { size: "Size L", price: 690000, stock: 7 },
    ],
  },

  // ==================== DANH MỤC: VỆ SINH (5 sản phẩm) ====================
  {
    id: 6,
    name: "Cát Đậu Nành Tofu Hữu Cơ Khử Mùi",
    brand: "Cature",
    petType: "Mèo",
    price: 115000,
    category: "Vệ sinh",
    image:
      "https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop",
    description:
      "Cát làm từ bã đậu nành thiên nhiên 100%, khóa mùi amoniac cực tốt, không bụi 99.9% bảo vệ hệ hô hấp cho Boss. Thân thiện với môi trường, có thể xả trực tiếp vào bồn cầu.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Đổ cát vào khay với độ dày từ 5-7cm.\n- Dọn chất thải vón cục hàng ngày và bổ sung lượng cát mới tương ứng.",
    isNew: true,
    variants: [
      { size: "Size S", price: 115000, stock: 100 }, // Giả lập gói nhỏ/lớn theo cân nặng
      { size: "Size M", price: 210000, stock: 80 },
    ],
  },
  {
    id: 7,
    name: "Tã Lót Chuồng Siêu Thấm Hút Than Hoạt Tính",
    brand: "Dono",
    petType: "Chó & Mèo",
    price: 140000,
    category: "Vệ sinh",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop",
    description:
      "Bề mặt dệt lưới than hoạt tính hấp thụ mùi hôi gấp 3 lần tã thông thường. Công nghệ gel khóa nước SAP Nhật Bản thấm hút tức thì, không tràn tràn viền.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Trải tã vào khay đi vệ sinh hoặc lót đáy chuồng.\n- Thay tã mới sau 1-2 ngày tùy thuộc vào tần suất đi vệ sinh của thú cưng.",
    isNew: false,
    variants: [
      { size: "Size S", price: 140000, stock: 50 },
      { size: "Size M", price: 180000, stock: 45 },
      { size: "Size L", price: 220000, stock: 30 },
    ],
  },
  {
    id: 8,
    name: "Khay Vệ Sinh Thành Cao Chống Văng Cát",
    brand: "Makar",
    petType: "Mèo",
    price: 240000,
    category: "Vệ sinh",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    description:
      "Nhựa PP cao cấp kháng khuẩn, thiết kế thành cao quây kín 3 mặt giúp ngăn chặn triệt để tình trạng mèo bới văng cát ra sàn nhà. Tặng kèm xẻng xúc cát tiện lợi.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Tháo rời nắp viền phía trên để cọ rửa khay bằng xà phòng định kỳ mỗi tuần một lần.",
    isNew: false,
    variants: [
      { size: "Size M", price: 240000, stock: 15 },
      { size: "Size L", price: 340000, stock: 12 },
    ],
  },
  {
    id: 9,
    name: "Xịt Khử Mùi Diệt Khuẩn Sinh Học Enzim",
    brand: "Joypet",
    petType: "Chó & Mèo",
    price: 165000,
    category: "Vệ sinh",
    image:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop",
    description:
      "Sử dụng các enzim sinh học tự nhiên phá hủy cấu trúc phân tử mùi hôi từ nước tiểu và phân, thay vì dùng hương liệu nhân tạo đè mùi. An toàn tuyệt đối nếu thú cưng liếm phải.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Xịt trực tiếp lên khay cát, lồng chuồng hoặc vết bẩn nước tiểu trên ghế sofa/sàn nhà sau khi đã lau sạch.",
    isNew: true,
    variants: [
      { size: "Size S", price: 165000, stock: 40 },
      { size: "Size M", price: 260000, stock: 25 },
    ],
  },
  {
    id: 10,
    name: "Bột Khử Mùi Khay Cát Vệ Sinh",
    brand: "Arm & Hammer",
    petType: "Mèo",
    price: 95000,
    category: "Vệ sinh",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    description:
      "Bột Baking Soda nguyên chất kết hợp tinh dầu hoa oải hương, rắc trực tiếp vào khay cát giúp kéo dài tuổi thọ của cát thêm 50%, giữ khay cát luôn khô ráo.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Rắc một lớp mỏng dưới đáy khay trước khi đổ cát, hoặc rắc lên trên mặt cát sau khi vừa dọn chất thải.",
    isNew: false,
    variants: [{ size: "Size S", price: 95000, stock: 60 }],
  },

  // ==================== DANH MỤC: MỸ PHẨM (5 sản phẩm) ====================
  {
    id: 11,
    name: "Sữa Tắm Dưỡng Lông Trắng Sáng Tinh Chất Khổ Qua",
    brand: "SOS",
    petType: "Chó & Mèo",
    price: 145000,
    category: "Mỹ phẩm",
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop",
    description:
      "Công thức đặc hiệu dành cho thú cưng lông trắng. Đánh bay vết ố vàng tận gốc, duy trì độ bạch kim óng ả tự nhiên mà không chứa chất tẩy độc hại gây khô xơ.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Hòa loãng sữa tắm với nước ấm theo tỷ lệ 1:5.\n- Thoa đều lên lông, massage 5-10 phút rồi xả thật sạch với nước.",
    isNew: false,
    variants: [
      { size: "Size S", price: 145000, stock: 35 },
      { size: "Size M", price: 230000, stock: 20 },
    ],
  },
  {
    id: 12,
    name: "Nước Hoa Khử Mùi Lưu Hương Lâu 7 Ngày",
    brand: "TropiClean",
    petType: "Chó & Mèo",
    price: 220000,
    category: "Mỹ phẩm",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
    description:
      "Chiết xuất tinh dầu mâm xôi và dừa đảo nhiệt đới. Không chứa cồn, cấp ẩm nhẹ cho da giúp loại bỏ mùi hôi đặc trưng của chó mèo ngay lập tức.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Xịt trực tiếp lên lông thú cưng từ khoảng cách 20cm (tránh vùng mắt, mũi, miệng).\n- Dùng lược chải đều lại lông.",
    isNew: true,
    variants: [{ size: "Size S", price: 220000, stock: 30 }],
  },
  {
    id: 13,
    name: "Gel Đánh Răng Vị Thịt Bò Không Cần Súc Miệng",
    brand: "Orozyme",
    petType: "Chó & Mèo",
    price: 185000,
    category: "Mỹ phẩm",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800&auto=format&fit=crop",
    description:
      "Chứa tổ hợp enzim tấn công trực tiếp mảng bám, ngăn ngừa sâu răng, viêm nướu và viêm hôi miệng. Vị thịt bò thơm ngon giúp thú cưng hợp tác liếm gel dễ dàng.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Bôi trực tiếp gel vào răng và nướu của thú cưng hàng ngày bằng bàn bải ngón tay đi kèm.",
    isNew: false,
    variants: [{ size: "Size S", price: 185000, stock: 40 }],
  },
  {
    id: 14,
    name: "Dung Dịch Vệ Sinh Tai Tự Tan Ráy Tai",
    brand: "Epi-Otic",
    petType: "Chó & Mèo",
    price: 160000,
    category: "Mỹ phẩm",
    image:
      "https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=800&auto=format&fit=crop",
    description:
      "Làm sạch bã nhờn, tế bào chết và dịch mủ tai hiệu quả. Công nghệ kháng khuẩn độc quyền giúp phòng ngừa bệnh viêm tai giữa và rận tai phiền toái.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Nhỏ 2-3 giọt vào ống tai, xoa nhẹ gốc tai trong 30 giây để dung dịch thẩm thấu.\n- Thú cưng sẽ tự lắc đầu bắn ráy tai ra ngoài, dùng bông lau sạch vành tai.",
    isNew: false,
    variants: [
      { size: "Size S", price: 160000, stock: 25 },
      { size: "Size M", price: 250000, stock: 15 },
    ],
  },
  {
    id: 15,
    name: "Kem Dưỡng Ẩm Chống Nứt Nẻ Đệm Chân",
    brand: "PawBalm",
    petType: "Chó & Mèo",
    price: 125000,
    category: "Mỹ phẩm",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    description:
      "Chiết xuất sáp ong organic và dầu bơ. Phục hồi cấp tốc các vết chai sần thô ráp, nứt nẻ chảy máu ở lòng bàn chân do đi trên nền xi măng nóng hoặc thời tiết hanh khô.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Lau sạch chân thú cưng, thoa một lớp kem mỏng trực tiếp lên các miếng đệm thịt, massage nhẹ nhàng cho thấm.",
    isNew: true,
    variants: [{ size: "Size S", price: 125000, stock: 50 }],
  },

  // ==================== DANH MỤC: THỨC ĂN (5 sản phẩm) ====================
  {
    id: 16,
    name: "Hạt Dinh Dưỡng Cao Cấp Không Ngũ Cốc (Grain-Free)",
    brand: "Orijen",
    petType: "Mèo",
    price: 520000,
    category: "Thức ăn",
    image:
      "https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?q=80&w=800&auto=format&fit=crop",
    description:
      "Chứa tới 85% thành phần từ thịt cá tươi sống (gà tây, cá hồi, trứng). Hoàn toàn không chứa ngũ cốc rẻ tiền, giúp hệ tiêu hóa khỏe mạnh, giảm dị ứng da.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Cho ăn trực tiếp theo bảng định lượng in trên bao bì dựa theo cân nặng của Boss.\n- Luôn chuẩn bị sẵn nước sạch bên cạnh khay thức ăn.",
    isNew: true,
    variants: [
      { size: "Size S", price: 520000, stock: 35 }, // Tương ứng túi 1.2kg, 1.8kg, 5.4kg
      { size: "Size M", price: 780000, stock: 20 },
      { size: "Size L", price: 1650000, stock: 10 },
    ],
  },
  {
    id: 17,
    name: "Pate Lon Vị Cá Hồi Và Gà Hầm Thượng Hạng",
    brand: "Royal Canin",
    petType: "Mèo",
    price: 45000,
    category: "Thức ăn",
    image:
      "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?q=80&w=800&auto=format&fit=crop",
    description:
      "Cấu trúc thạch mềm nhuyễn mọng nước, kích thích vị giác tối đa kể cả những chú mèo kén ăn nhất. Cung cấp độ ẩm dồi dào ngăn ngừa sỏi tiết niệu.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Ăn trực tiếp hoặc trộn chung với hạt khô.\n- Sau khi mở nắp, bảo quản trong ngăn mát tủ lạnh và dùng hết trong vòng 48 giờ.",
    isNew: false,
    variants: [{ size: "Size S", price: 45000, stock: 200 }],
  },
  {
    id: 18,
    name: "Bánh Thưởng Ức Gà Sấy Thăng Hoa Chữ Lạnh",
    brand: "FreezeDried",
    petType: "Chó & Mèo",
    price: 85000,
    category: "Thức ăn",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    description:
      "Sử dụng công nghệ sấy thăng hoa ở nhiệt độ âm 40 độ C của ngành phi hành vũ trụ, giữ trọn vẹn 99% cấu trúc dinh dưỡng và hương vị nguyên bản của thịt gà tươi.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Dùng làm bánh thưởng khi huấn luyện thú cưng hoặc xé nhỏ bóp vụn trộn vào hạt để tăng độ thơm.",
    isNew: true,
    variants: [
      { size: "Size S", price: 85000, stock: 120 },
      { size: "Size M", price: 160000, stock: 60 },
    ],
  },
  {
    id: 19,
    name: "Sữa Bột Thay Thế Tương Đương Sữa Mẹ Cho Thú Cưng Sơ Sinh",
    brand: "PetLac",
    petType: "Chó & Mèo",
    price: 290000,
    category: "Thức ăn",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    description:
      "Giàu calo, protein và carbohydrate dễ hấp thụ. Bổ sung các vi sinh vật có lợi giúp thúc đẩy hệ tiêu hóa non nớt của chó mèo sơ sinh mất mẹ hoặc thiếu sữa.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Pha bột sữa với nước ấm 40 độ C theo tỷ lệ 1 muỗng sữa : 2 muỗng nước.\n- Lắc đều cho tan hết, thử nhiệt độ lên cổ tay trước khi cho bé bú.",
    isNew: false,
    variants: [{ size: "Size S", price: 290000, stock: 15 }],
  },
  {
    id: 20,
    name: "Hạt Khô Hỗ Trợ Đánh Bay Búi Lông Trong Dạ Dày",
    brand: "Hill's Science Diet",
    petType: "Mèo",
    price: 380000,
    category: "Thức ăn",
    image:
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=800&auto=format&fit=crop",
    description:
      "Chứa chất xơ tự nhiên giàu công năng, nhẹ nhàng kết dính các sợi lông rụng dính trong bao tử trong lúc mèo liếm lông để đào thải một cách tự nhiên ra ngoài theo đường phân.",
    usageInstructions:
      "🐾 HƯỚNG DẪN:\n- Thích hợp cho mèo trưởng thành từ 1 đến 6 tuổi có xu hướng hay bị nôn mửa ra búi lông xơ.",
    isNew: false,
    variants: [
      { size: "Size S", price: 380000, stock: 40 },
      { size: "Size M", price: 650000, stock: 20 },
    ],
  },
];
