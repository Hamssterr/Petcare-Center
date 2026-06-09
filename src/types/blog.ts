export type BlogType = "Blog" | "News";

export interface Blog {
  id: string;
  title: string;
  category: BlogType;
  description: string;
  content: string;
  image: string;
  readTime?: string;
  href: string;
  createdAt: string;
}

export const mockBlogs: Blog[] = [
  {
    id: "1",
    title: "Cẩm nang chăm sóc lông cho mèo Anh Lông Ngắn tại nhà chuẩn Spa",
    category: "Blog",
    description:
      "Lông mèo Anh Lông Ngắn tuy dày nhưng rất dễ rụng và bị xơ nếu không chăm sóc đúng cách. Khám phá bí quyết chải chuốt và tắm sấy cho bé ngay tại nhà.",
    content:
      "Mèo Anh Lông Ngắn (Aln) sở hữu lớp lông siêu dày và êm ái, nhưng đây cũng là nỗi ám ảnh của sen vào mùa rụng lông. Để giữ cho bộ lông của Boss luôn bóng mượt, bạn cần nắm rõ quy trình sau:\n\n1. Chọn lược chải phù hợp:\nNên sử dụng lược chải lông rụng (lược rơ-moóc) hoặc găng tay cao su để loại bỏ lông chết hàng ngày. Chải nhẹ nhàng từ đầu xuống đuôi.\n\n2. Tần suất tắm khoa học:\nMèo không cần tắm quá nhiều. Tần suất lý tưởng là 1 lần/tháng bằng sữa tắm chuyên dụng cho mèo. Tuyệt đối không dùng sữa tắm của người vì độ pH khác nhau sẽ gây khô da, nấm ngứa.\n\n3. Quy trình tắm sấy chuẩn Spa:\n- Chải sạch lông rối trước khi tắm.\n- Dùng nước ấm nhẹ, xoa dầu gội và massage nhẹ nhàng.\n- Xả thật sạch với nước để không sót xà phòng trên da.\n- Sấy khô tuyệt đối: Sử dụng máy sấy chuyên dụng cho thú cưng ở nhiệt độ vừa phải. Lông ẩm là nguyên nhân chính gây ra bệnh nấm da (vảy nến) ở mèo.",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    readTime: "10 phút",
    href: "/blog/cham-soc-long-meo-anh-long-ngan",
    createdAt: "15/05/2026",
  },
  {
    id: "2",
    title:
      "Lịch tiêm phòng Vaccine cho chó con: Những mũi tiêm không thể bỏ qua",
    category: "Blog",
    description:
      "Tiêm phòng đúng lịch là cách duy nhất bảo vệ cún cưng khỏi các căn bệnh nguy hiểm có tỷ lệ tử vong cao như Parvo, Care hay bệnh Dại.",
    content:
      "Hệ miễn dịch của chó con rất non nớt sau khi cai sữa mẹ. Việc tuân thủ lịch tiêm phòng từ bác sĩ thú y là vô cùng quan trọng:\n\n💉 Lịch tiêm phòng chuẩn cho cún:\n- Mũi 1 (6 - 8 tuần tuổi): Tiêm mũi vaccine kết hợp 5 bệnh (Parvo, Care, Gan truyền nhiễm, Ho cũi chó, Phó cúm).\n- Mũi 2 (10 - 12 tuần tuổi): Tiêm nhắc lại và nâng cấp lên vaccine 7 bệnh (bổ sung thêm bệnh Leptospirosis).\n- Mũi 3 (14 - 16 tuần tuổi): Tiêm mũi 7 bệnh cuối cùng để hoàn thành kháng thể.\n- Tiêm phòng Dại: Thực hiện khi cún đạt từ 3 tháng tuổi trở lên.\n\n⚠️ Lưu ý quan trọng khi đi tiêm phòng:\n- Chỉ tiêm phòng khi cún hoàn toàn khỏe mạnh, không có dấu hiệu sốt, tiêu chảy hay bỏ ăn.\n- Sau khi tiêm, theo dõi cún tại phòng khám 30 phút để kiểm tra phản ứng sốc thuốc.\n- Kiêng tắm cho cún ít nhất 5-7 ngày sau khi tiêm chủng.",
    image:
      "https://images.unsplash.com/photo-1581888227599-779811939961?q=80&w=800&auto=format&fit=crop",
    href: "/blog/lich-tiem-phong-vaccine-cho-cho-con",
    createdAt: "20/05/2026",
  },
  {
    id: "3",
    title: "Chế độ dinh dưỡng hoàn hảo cho cún Poodle theo từng giai đoạn tuổi",
    category: "News",
    description:
      "Mỗi độ tuổi, Poodle cần một hàm lượng protein và khoáng chất khác nhau để phát triển khung xương toàn diện và giữ màu lông không bị bạc.",
    content:
      "Poodle là giống chó thông minh nhưng có hệ tiêu hóa khá nhạy cảm. Để nuôi dưỡng một chú Poodle khỏe mạnh, bạn cần chia chế độ ăn theo 3 giai đoạn:\n\nGiai đoạn từ 2 - 6 tháng tuổi (Ăn dặm):\nLúc này hệ tiêu hóa của cún còn yếu. Nếu cho ăn hạt, bạn bắt buộc phải ngâm mềm với nước ấm hoặc sữa chuyên dụng cho thú cưng từ 15-20 phút. Chia nhỏ thành 4-5 bữa/ngày.\n\nGiai đoạn từ 6 - 12 tháng tuổi (Phát triển thể chất):\nCún cần lượng protein cao từ thịt bò, ức gà, trứng vịt lộn để phát triển cơ bắp và mọc lông định hình. Giai đoạn này có thể cho ăn hạt khô hoàn toàn để rèn luyện cơ hàm và giảm mảng bám răng.\n\n✨ Bí quyết để Poodle có bộ lông xoăn dày và không phai màu:\nBổ sung dầu cá hồi hoặc lòng đỏ trứng gà (nấu chín) vào khẩu phần ăn hàng tuần. Axit béo Omega-3 và Omega-6 sẽ giúp nang lông khỏe mạnh, giảm rụng và kích thích lông lên màu bóng bẩy.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
    href: "/blog/che-do-dinh-duong-cho-cho-poodle",
    createdAt: "22/05/2026",
  },
  {
    id: "4",
    title:
      "Dấu hiệu nhận biết mèo bị stress và cách giúp Boss giải tỏa căng thẳng",
    category: "News",
    description:
      "Mèo là loài động vật rất nhạy cảm với sự thay đổi môi trường. Stress kéo dài có thể dẫn đến các bệnh về đường tiết niệu nguy hiểm ở mèo.",
    content:
      "Không giống như chó, mèo khi gặp căng thẳng thường có biểu hiện rất âm thầm khiến chủ nuôi khó nhận ra. Nếu không can thiệp kịp thời, stress sẽ làm suy giảm hệ miễn dịch của mèo.\n\n🔍 Các dấu hiệu cảnh báo Boss đang bị stress:\n- Thay đổi thói quen đi vệ sinh: Đi bậy ra ngoài khay cát, tiểu rắt, tiểu ra máu.\n- Liếm lông quá mức: Liếm liên tục ở một vùng (thường là bụng hoặc chân) đến mức rụng trụi lông, lộ da.\n- Trốn tránh: Nằm im trong góc tối, gầm giường, không muốn tiếp xúc với người.\n- Kêu gào liên tục hoặc trở nên hung dữ bất thường.\n\n🌱 Cách giúp mèo lấy lại bình tĩnh:\n- Giữ không gian sống yên tĩnh, hạn chế tiếng ồn lớn.\n- Sử dụng cỏ mèo (Catnip) hoặc xịt pheromone làm dịu tâm trạng.\n- Tạo các không gian trên cao (như chuồng cây, kệ tường) để mèo ẩn nấp và quan sát an toàn.\n- Dành ít nhất 15 phút mỗi ngày để chơi đùa cùng mèo bằng cần câu hoặc tia laser.",
    image:
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800&auto=format&fit=crop",
    href: "/blog/dau-hieu-meo-bi-stress-va-cach-xu-ly",
    createdAt: "24/05/2026",
  },
  {
    id: "5",
    title: "Top 5 sai lầm tai hại khi chọn thức ăn hạt khô cho chó mèo",
    category: "News",
    description:
      "Chọn hạt chỉ dựa vào giá thành hoặc bao bì bắt mắt là sai lầm phổ biến của nhiều sen, vô tình gây gánh nặng lên thận và gan của thú cưng.",
    content:
      "Thức ăn hạt khô mang lại sự tiện lợi, nhưng nếu chọn sai cách, bạn đang trực tiếp ảnh hưởng đến tuổi thọ của thú cưng. Hãy xem bạn có đang mắc phải các sai lầm này không:\n\n1. Chỉ nhìn vào phần trăm Protein tổng số:\nNhiều loại hạt rẻ tiền ghi % protein rất cao nhưng thực chất lại đến từ phụ phẩm thực vật (ngô, đậu nành) chứ không phải thịt thật. Thú cưng rất khó hấp thụ protein thực vật.\n\n2. Thành phần đầu tiên không phải là thịt:\nTheo quy định, thành phần nào chiếm tỷ trọng lớn nhất phải được ghi đầu tiên trên bao bì. Nếu bạn thấy 'Bột ngô' hoặc 'Lúa mì' đứng đầu, hãy cân nhắc đổi hạt khác.\n\n3. Cho mèo ăn hạt khô nhưng lười cho uống nước:\nMèo có cơ chế khát rất kém. Ăn hạt khô (độ ẩm < 10%) trong thời gian dài mà không uống đủ nước là nguyên nhân hàng đầu gây ra sỏi thận và tắc nghẽn đường tiết niệu.",
    image:
      "https://images.unsplash.com/photo-1585499193151-0f50d54c4e1c?q=80&w=800&auto=format&fit=crop",
    href: "/blog/sai-lam-khi-chon-hat-cho-cho-meo",
    createdAt: "25/05/2026",
  },
  {
    id: "6",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "7",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "8",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "9",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "10",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "11",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "12",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
  {
    id: "13",
    title:
      "Dịch vụ nội trú Pet Hotel: Khi nào bạn nên gửi thú cưng đi 'ở khách sạn'?",
    category: "Blog",
    description:
      "Đi công tác, du lịch ngày Tết hay sửa nhà là lúc bạn nên cân nhắc dịch vụ lưu trú thú cưng để đảm bảo an toàn tuyệt đối cho bé.",
    content:
      "Gửi thú cưng tại các khách sạn thú cưng (Pet Hotel) chuyên nghiệp mang lại sự an tâm cho chủ nuôi khi vắng nhà, thay vì để các bé một mình đối mặt với nỗi sợ cô đơn:\n\n🏢 Quy trình nhận phòng tiêu chuẩn tại Ngân Phát:\n- Kiểm tra sức khỏe đầu vào: Đảm bảo bé không bị ve rận, nấm da hay các bệnh truyền nhiễm trước khi vào khu lưu trú chung.\n- Kiểm tra sổ tiêm phòng: Yêu cầu thú cưng đã được tiêm ít nhất 2 mũi vaccine cơ bản.\n\n✨ Lợi ích khi gửi Boss tại Pet Hotel:\n- Phòng điều hòa mát mẻ 24/7, luôn được khử khuẩn định kỳ.\n- Chế độ ăn uống theo đúng thói quen của bé ở nhà.\n- Có camera giám sát giúp sen có thể ngắm nhìn Boss bất cứ lúc nào qua điện thoại.",
    image:
      "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    href: "/blog/khi-nao-nen-gui-thu-cung-vao-pet-hotel",
    createdAt: "27/05/2026",
  },
];

export const BlogFilter: { name: string; code: BlogType }[] = [
  { name: "Blog", code: "Blog" },
  { name: "News", code: "News" },
];
