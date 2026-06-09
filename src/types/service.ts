import tiemphong from "../../public/tiem-phong.png";
import khachsan from "../../public/khachsan.png";
import spa from "../../public/spa.png";
import phauthuat from "../../public/phauthuat.png";
import khambenh from "../../public/khambenh.png";
import capcuu from "../../public/capcuu.png";
import { StaticImageData } from "next/image";

export interface IService {
  id: string;
  name: string;
  description: string;
  content?: string;
  image?: string | StaticImageData;
  petType: string;
  duration: string;
}

export const mockServicesData: IService[] = [
  {
    id: "kham-tong-quat",
    name: "Khám Sức Khỏe Tổng Quát",
    description:
      "Kiểm tra toàn diện định kỳ, tầm soát bệnh lý nội khoa và tư vấn dinh dưỡng tối ưu theo từng thể trạng của thú cưng.",
    content:
      "Dịch vụ khám sức khỏe tổng quát tại Ngân Phát giúp phát hiện sớm các mầm bệnh tiềm ẩn trước khi chúng chuyển biến nặng:\n\n🐾 Các hạng mục kiểm tra bao gồm:\n- Khám lâm sàng: Kiểm tra tai, mắt, mũi, miệng, hạch ngoại vi và hệ thống da lông.\n- Đo chỉ số sinh tồn: Thân nhiệt, nhịp tim, nhịp thở và huyết áp.\n- Xét nghiệm máu tổng hợp: Đánh giá chức năng gan, thận, tầm soát bệnh tiểu đường và các bệnh truyền nhiễm do ký sinh trùng máu.\n- Siêu âm & X-quang: Kiểm tra cấu trúc các cơ quan nội tạng bên trong ổ bụng và phát hiện dị vật (nếu có).",
    image: khambenh,
    petType: "Chó & Mèo",
    duration: "30 - 45 phút",
  },
  {
    id: "tiem-phong",
    name: "Tiêm Phòng & Chủng Ngừa",
    description:
      "Cung cấp đầy đủ các mũi tiêm ngừa bệnh truyền nhiễm nguy hiểm bám sát theo phác đồ y khoa chuẩn quốc tế.",
    content:
      "Tiêm vaccine là biện pháp chủ động và hiệu quả nhất để bảo vệ thú cưng khỏi các đại dịch có tỷ lệ tử vong lên đến 90% như Parvo, Care ở chó hay giảm bạch cầu ở mèo:\n\n💉 Quy trình tiêm phòng nghiêm ngặt tại phòng khám:\n- Bác sĩ tiến hành kiểm tra lâm sàng và đo thân nhiệt (chỉ tiêm khi thú cưng hoàn toàn khỏe mạnh).\n- Sử dụng nguồn vaccine nhập khẩu chính ngạch, bảo quản nghiêm ngặt trong hệ thống tủ lạnh chuyên dụng.\n- Cấp sổ theo dõi sức khỏe và tự động nhắn tin nhắc lịch tiêm nhắc lại hàng năm cho chủ nuôi.",
    image: tiemphong,
    petType: "Chó & Mèo",
    duration: "15 - 20 phút",
  },
  {
    id: "cat-tia-long",
    name: "Cắt Tỉa Lông Nghệ Thuật",
    description:
      "Combo tắm dưỡng mượt, sấy đánh bông, vệ sinh tai móng và cắt tạo kiểu lông theo yêu cầu bởi các Groomer chuyên nghiệp.",
    content:
      "Không chỉ giúp Boss lột xác với vẻ ngoài xinh đẹp, dịch vụ Spa tại Ngân Phát còn giúp cải thiện sức khỏe da lông rõ rệt:\n\n🧼 Quy trình 7 bước lưu hương chuẩn Spa:\n1. Kiểm tra tình trạng da lông xem có bị nấm, ký sinh trùng hay không.\n2. Cắt ngắn móng, mài dũa góc sắc và nhổ lông tai, vệ sinh tuyến hôi.\n3. Chải tơi lông, gỡ các khối lông rối xơ.\n4. Tắm 2 lần bằng dầu gội trị liệu và dầu xả dưỡng lông chuyên dụng.\n5. Sấy khô kết hợp đánh bông xốp lông.\n6. Cắt tỉa, tạo kiểu (Style BOBO, Teddy...) theo phác thảo chuẩn tỉ lệ cơ thể.\n7. Xịt dưỡng hoa quả tạo độ bóng và lưu hương.",
    image: spa,
    petType: "Chó & Mèo",
    duration: "60 - 120 phút",
  },
  {
    id: "khach-san",
    name: "Khách Sạn Thú Cưng (Pet Hotel)",
    description:
      "Dịch vụ lưu trú cao cấp phòng điều hòa 24/7, chế độ dinh dưỡng khoa học và có hệ thống camera giám sát trực tuyến.",
    content:
      "Bạn phải đi công tác, du lịch xa hay sửa sang nhà cửa? Hãy để Boss tận hưởng kỳ nghỉ dưỡng chuẩn 5 sao tại hệ thống Pet Hotel của Ngân Phát:\n\n🏢 Tiện ích phòng ở vượt trội:\n- Không gian phòng ốc riêng biệt, được trang bị đệm nhung ấm áp và đồ chơi giải trí.\n- Hệ thống lọc không khí và điều hòa giữ nhiệt độ lý tưởng ổn định ở mức 25 độ C.\n- Chế độ dinh dưỡng cao cấp (Hạt Grain-free + Pate tươi nấu mới mỗi ngày).\n- Sân chơi chung rộng rãi, các bé được thả ra vận động và giao lưu 2 lần/ngàyunder sự giám sát của nhân viên.",
    image: khachsan,
    petType: "Chó & Mèo",
    duration: "Tính theo ngày",
  },
  {
    id: "cap-cuu",
    name: "Cấp Cứu Khẩn Cấp 24/7",
    description:
      "Đội ngũ y bác sĩ túc trực xuyên đêm, sẵn sàng trang thiết bị ứng phó ngay lập tức với các ca bệnh nguy kịch hoặc tai nạn.",
    content:
      "Trong y tế thú cưng, thời gian là mạng sống. Hệ thống cấp cứu của Thú y Ngân Phát luôn trong trạng thái sẵn sàng kích hoạt bất kể ngày đêm:\n\n🚨 Tiếp nhận xử lý khẩn cấp các trường hợp:\n- Tai nạn va chạm giao thông, chấn thương vỡ xương, mất máu cấp.\n- Trúng độc thức ăn, ngộ độc hóa chất, bả chuột.\n- Khó thở, suy hô hấp, co giật, sốt cao co giật không ngắt.\n- Hỗ trợ đỡ đẻ khó, mổ đẻ khẩn cấp muộn.\n\n*Holine cấp cứu riêng biệt luôn có bác sĩ trực máy phản ứng nhanh.",
    image: capcuu,
    petType: "Tất cả thú cưng",
    duration: "Phục vụ 24/7",
  },
  {
    id: "phau-thuat",
    name: "Phẫu Thuật Ngoại Khoa",
    description:
      "Thực hiện các ca phẫu thuật từ cơ bản (triệt sản) đến chuyên sâu (nối xương, mổ sỏi, khối u) với phòng mổ vô trùng tuyệt đối.",
    content:
      "Phòng mổ tại Ngân Phát đạt tiêu chuẩn vô trùng y khoa với hệ thống máy móc hỗ trợ hiện đại bậc nhất:\n\n🛠️ Các dịch vụ phẫu thuật thế mạnh:\n- Phẫu thuật nhân đạo: Triệt sản thẩm mỹ sẹo nhỏ cho chó mèo đực và cái.\n- Phẫu thuật mô mềm: Cắt bỏ khối u ác tính, mổ lấy sỏi bàng quang, sỏi thận, khâu thẩm mỹ vết thương rách sâu.\n- Phẫu thuật chỉnh hình: Nối xương, đóng đinh nội tủy, chỉnh dị tật xương do tai nạn.\n\n*Đặc biệt áp dụng hệ thống máy gây mê khí dung hoàn toàn mới, giúp thú cưng tỉnh táo nhanh chóng sau mổ và giảm thiểu tối đa rủi ro sốc thuốc mê.",
    image: phauthuat,
    petType: "Chó & Mèo",
    duration: "45 - 120 phút",
  },
];

export type IServiceBasic = Pick<IService, "id" | "name" | "image">;

export const mockServices: IServiceBasic[] = [
  {
    id: "kham-tong-quat",
    name: "Khám Sức Khỏe Tổng Quát",
    image: khambenh,
  },
  {
    id: "tiem-phong",
    name: "Tiêm Phòng",
    image: tiemphong,
  },
  {
    id: "cat-tia-long",
    name: "Cắt Tỉa Lông Nghệ Thuật",
    image: spa,
  },
  {
    id: "khach-san",
    name: "Khách Sạn Thú Cưng",
    image: khachsan,
  },
  {
    id: "cap-cuu",
    name: "Cấp Cứu",
    image: capcuu,
  },
  {
    id: "phau-thuat",
    name: "Phẫu Thuật",
    image: phauthuat,
  },
];
