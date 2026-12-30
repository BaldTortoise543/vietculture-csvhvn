import type { Chapter } from "@/types/course";

export const CHAPTER_2: Chapter = {
  id: "ch2",
  number: 2,
  title: "Các thành tố Văn hóa Việt Nam",
  subtitle: "Văn hóa vật chất, Văn hóa xã hội và Văn hóa tinh thần",
  description:
    "Khám phá cấu trúc toàn diện của văn hóa Việt Nam qua 3 mảng lớn: Vật chất (ẩm thực, trang phục, cư trú, giao thông), Xã hội (gia đình, làng xã, quốc gia) và Tinh thần (tín ngưỡng, tôn giáo, phong tục, nghệ thuật, tư tưởng).",
  refPages: "Tr. 31–62",
  accentColor: "blue",
  introduction:
    "Chương 2 đi sâu vào từng thành tố cấu thành đời sống vật chất, tổ chức xã hội và đời sống tinh thần của người Việt truyền thống. Qua đó giúp người học lý giải được dấu ấn của nền văn minh nông nghiệp lúa nước và môi trường sông nước trong từng bữa cơm, nếp áo, mái nhà, cấu trúc làng xã cho đến tín ngưỡng, tôn giáo, phong tục và tư duy triết lý âm dương – ngũ hành.",
  objectives: [
    "Phân tích được cơ cấu bữa ăn, đặc trưng ẩm thực, trang phục, nhà ở và giao thông truyền thống Việt Nam.",
    "Hiểu rõ cấu trúc gia đình – gia tộc, tính cộng đồng & tự trị của làng xã và thiết chế quốc gia quân chủ thân dân.",
    "Phân biệt được các tín ngưỡng dân gian (Phồn thực, Thờ Mẫu, Thành hoàng, Tứ bất tử) và 4 tôn giáo lớn tại Việt Nam.",
    "Trình bày được phong tục hôn nhân, tang ma, lễ Tết – lễ hội, văn hóa giao tiếp, nghệ thuật và tư tưởng học thuật.",
  ],
  lessons: [
    {
      id: "ch2-l1",
      chapterId: "ch2",
      order: 1,
      title: "Văn hóa vật chất",
      subtitle: "Ẩm thực, Trang phục, Cư trú và Giao thông truyền thống",
      refPages: "Mục 2.1.1 – 2.1.4 (tr. 31–36)",
      estimatedMinutes: 22,
      objectives: [
        "Giải thích cơ cấu bữa ăn Cơm – Rau – Cá – Thịt và 3 đặc trưng ẩm thực Việt.",
        "Nắm vững chất liệu, màu sắc âm/dương và các loại hình trang phục truyền thống.",
        "Hiểu tiêu chí chọn đất, hướng nhà, kết cấu khung mộng và số lẻ ước lệ trong kiến trúc nhà ở.",
      ],
      sections: [
        {
          id: "ch2-l1-s1",
          title: "2.1.1. Văn hóa ẩm thực",
          content: [
            "Cơ cấu bữa ăn thiên về thực vật theo thứ tự: Lúa gạo (đứng đầu) → Rau quả (đặc thù: rau muống, dưa cà) → Thủy sản (đứng đầu thức ăn động vật, chế tạo nước mắm) → Thịt (vị trí khiêm tốn) + gia vị, ăn trầu, thuốc lào (điếu cày, điếu bát, điếu ống), rượu trắng/rượu đế.",
            "3 đặc trưng nổi bật: (1) Tính tổng hợp (chế biến đủ ngũ chất, ngũ vị, ngũ sắc; ăn tổng hợp nhiều món); (2) Tính cộng đồng ('ăn trông nồi, ngồi trông hướng', rượu cần); (3) Tính linh hoạt và biện chứng âm dương (đôi đũa đa năng; phân biệt thức ăn theo 5 mức hàn – nhiệt – ôn – bình – trung tính; ăn theo mùa, theo vùng).",
          ],
        },
        {
          id: "ch2-l1-s2",
          title: "2.1.2. Văn hóa trang phục",
          content: [
            "Chất liệu có nguồn gốc thực vật, nhẹ thoáng: gai, đay, chuối, bông, tơ tằm. Màu sắc: ngày thường chọn màu âm tính (nâu, đen, chàm, gụ, tím Huế); lễ hội chọn màu dương tính (đỏ, điều, vàng, xanh).",
            "Nữ: váy (váy mở, váy kín), yếm (nâu, trắng, đào), áo tứ thân/năm thân, áo cánh/áo bà ba; khăn vấn đuôi gà, khăn vuông mỏ quạ/đồng tiền, nón quai thao. Nam: khố → quần lá tọa, áo the đen. Tục xăm mình (hình cá sấu để xuống nước khỏi bị hại) và nhuộm răng đen.",
          ],
        },
        {
          id: "ch2-l1-s3",
          title: "2.1.3 – 2.1.4. Văn hóa cư trú và Giao thông",
          content: [
            "Cư trú: Nhà sàn (ứng phó lũ lụt), mái cong hình thuyền. Chọn hướng Nam / Đông Nam để tránh gió lạnh phương Bắc, bão phương Đông, nắng nóng phương Tây. Tiêu chí chọn vị trí: 'nhất cận thị, nhị cận lân, tam cận giang, tứ cận lộ, ngũ cận điền'. Kết cấu khung mộng linh hoạt dễ tháo lắp, coi trọng số lẻ ước lệ (tam quan, tam cấp, ba gian hai chái).",
            "Giao thông: Đường bộ gồm đường thiên lý, hàng tỉnh, hàng xã. Phương tiện: đi bộ, gồng gánh, xe cút kít; phương châm 'Nam di chu, Bắc di mã' (Nam đi thuyền, Bắc đi ngựa). Đường thủy phát triển mạnh với đò dọc/ngang, thuyền thúng, độc mộc, tam bản, thuyền chiến, thuyền rồng.",
          ],
        },
      ],
      keyConcepts: [
        { term: "Biện chứng âm dương ẩm thực", definition: "Phân loại thức ăn theo 5 mức (hàn, nhiệt, ôn, bình, trung tính) để cân bằng âm dương.", ref: "tr. 32" },
        { term: "Quần lá tọa", definition: "Quần nam ống rộng, đũng sâu, cạp to bản thắt dây ngoài rồi thả cạp rủ xuống.", ref: "tr. 33" },
        { term: "Nam di chu, Bắc di mã", definition: "Miền Nam sông nước đi thuyền, miền Bắc du mục đi ngựa.", ref: "tr. 35" },
      ],
    },
    {
      id: "ch2-l2",
      chapterId: "ch2",
      order: 2,
      title: "Văn hóa xã hội",
      subtitle: "Gia đình – Gia tộc, Làng xã và Quốc gia",
      refPages: "Mục 2.2.1 – 2.2.3 (tr. 36–40)",
      estimatedMinutes: 20,
      objectives: [
        "Hiểu vai trò tế bào của gia đình (2–3 thế hệ) và gia tộc (9 thế hệ, từ đường, gia phả, hương hỏa).",
        "Phân biệt Làng (cộng đồng dân gian) và Xã (đơn vị hành chính), lệ làng vs phép nước, làng Bắc Bộ vs Nam Bộ.",
        "Nắm vững các quốc hiệu Việt Nam qua các thời kỳ và đặc trưng quân chủ thân dân.",
      ],
      sections: [
        {
          id: "ch2-l2-s1",
          title: "2.2.1. Văn hóa gia đình và gia tộc",
          content: [
            "Phổ biến là gia đình nhỏ 2–3 thế hệ (4–8 người); thượng lưu có đại gia đình 4–5 thế hệ. Hai quan hệ cơ bản: bố mẹ – con cái (đạo hiếu) và vợ – chồng (đề cao vai trò người vợ). Hệ quả tiêu cực của việc quá đề cao nối dõi: trọng nam trọng trưởng, đa thê.",
            "Gia tộc mở rộng trong phạm vi 9 thế hệ; có Từ đường (nhà thờ họ), Gia phả, Ruộng hương hỏa (giao con trai trưởng) hoặc Ruộng kỵ (nếu không có con trai). Hộ gia đình là đơn vị kinh tế và tư cách pháp nhân (lệ phong tước, phong ấm; trọng tội chịu tru di tam tộc).",
          ],
        },
        {
          id: "ch2-l2-s2",
          title: "2.2.2. Văn hóa làng xã",
          content: [
            "Xã mang tính hành chính; Làng là cộng đồng dân gian cố kết chặt chẽ và tự quản. Làng Bắc Bộ khép kín sau lũy tre xanh, cổng làng, đình, cây đa, giếng nước; làng Nam Bộ khai phá dọc kênh rạch, thoáng mở hơn.",
            "Chính trị tự quản: tồn tại song song bộ máy nhà nước (hành pháp) và Hội đồng kỳ mục (lập pháp), lực lượng tuần đinh. Tinh thần: Lệ làng (mềm dẻo) đối trọng Phép nước (cứng rắn) → thỏa hiệp thành Hương ước, Khoán ước. Tôn giáo làng là tục thờ Thành hoàng.",
          ],
        },
        {
          id: "ch2-l2-s3",
          title: "2.2.3. Văn hóa quốc gia",
          content: [
            "Chuỗi quốc hiệu qua các thời kỳ: Văn Lang → Âu Lạc → Vạn Xuân (Lý Bôn) → Đại Cồ Việt (Đinh) → Đại Việt (Lý–Trần–Lê) / Đại Ngu (Hồ) → Việt Nam / Đại Nam (Nguyễn). Tên do phương Bắc gọi mang ý khinh thị: Giao Chỉ, An Nam.",
            "Thiết chế quân chủ tập quyền ('Thay trời trị dân', biểu tượng rồng và màu vàng/hành Thổ) nhưng khi vào Việt Nam đã hỗn dung với truyền thống cộng đồng Nam Á, tạo nên chủ nghĩa dân bản, thân dân.",
          ],
        },
      ],
      keyConcepts: [
        { term: "Ruộng hương hỏa / Ruộng kỵ", definition: "Ruộng giao con trai trưởng lo thờ cúng họ; không có con trai thì giao họ hàng gọi là ruộng kỵ.", ref: "tr. 37" },
        { term: "Hương ước", definition: "Văn bản thỏa hiệp giữa lệ làng và phép nước do nho sĩ làng soạn thảo.", ref: "tr. 39" },
      ],
    },
    {
      id: "ch2-l3",
      chapterId: "ch2",
      order: 3,
      title: "Tôn giáo và Tín ngưỡng Việt Nam",
      subtitle: "Tín ngưỡng dân gian, Phật giáo, Đạo giáo, Nho giáo và Đạo Gia tô",
      refPages: "Mục 2.3.1 (tr. 40–47)",
      estimatedMinutes: 25,
      objectives: [
        "Phân loại các tín ngưỡng dân gian: Thành hoàng, Phồn thực, Thờ Mẫu, Tổ tiên và Tứ bất tử.",
        "Nắm vững giáo lý cốt lõi và lịch sử du nhập của Phật giáo, Đạo giáo, Nho giáo, Công giáo.",
      ],
      sections: [
        {
          id: "ch2-l3-s1",
          title: "Tín ngưỡng dân gian",
          content: [
            "Vạn vật hữu linh; thờ Thiên thần (Tản Viên, Thánh Gióng) và Nhân thần (Hùng Vương, Hai Bà Trưng, Trần Quốc Tuấn...). Thành hoàng chia Thượng – Trung – Hạ đẳng thần.",
            "Tín ngưỡng phồn thực: sùng bái cơ quan sinh dục và hành vi tính giao (Linga–Yoni ở Chămpa).",
            "Tín ngưỡng thờ Mẫu: Tam phủ, Tứ phủ (Mẫu Thượng Thiên, Thượng Ngàn, Thoải, Mẫu Liễu Hạnh – Phủ Giày, đền Sòng, phủ Tây Hồ); đan xen Phật giáo với Phật Mẫu Man Nương (chùa Dâu) và Tứ pháp (Vân, Vũ, Lôi, Điện); phía Nam có Thiên Y A Na (Poonagar), Bà Chúa Ngọc, Bà Chúa Xứ. Nghệ thuật: hát chầu văn, lên đồng.",
            "Tứ bất tử: Tản Viên, Thánh Gióng, Chử Đồng Tử, Liễu Hạnh.",
          ],
        },
        {
          id: "ch2-l3-s2",
          title: "Các tôn giáo lớn tại Việt Nam",
          content: [
            "Phật giáo: Tứ diệu đế (Khổ, Tập, Diệt, Đạo – Bát chánh đạo gồm Giới, Định, Tuệ); Tam tạng kinh; Tam bảo (Phật–Pháp–Tăng). Hai tông phái chính: Đại thừa (VN, TQ, Nhật, Triều Tiên) và Tiểu thừa (Sri Lanka, Thái Lan, Myanmar, Campuchia), cùng Kim cương thừa. Du nhập từ TK I SCN tại Luy Lâu; dòng thiền Tỳ-ni-đa-lưu-chi (TK VI), Vô Ngôn Tông (TK IX).",
            "Đạo giáo: Cuối TK II. Đạo giáo Thần tiên hạn hẹp (Cao Biền), Đạo giáo Phù thủy hòa quyện mạnh mẽ vào tín ngưỡng dân gian.",
            "Nho giáo: Khổng Tử, Mạnh Tử; đào tạo người quân tử ('tu thân, tề gia, trị quốc, bình thiên hạ'), nhân trị và chính danh; Tứ thư & Ngũ kinh. Chính thức tiếp nhận năm 1070 (lập Văn Miếu), độc tôn TK XV. Nho giáo VN đậm thực dụng, trọng nhân nghĩa, nhạt lễ.",
            "Đạo Gia tô (Công giáo): Kinh thánh (Cựu ước, Tân ước); truyền bá năm 1533 (I-nê-khu tại Ninh Cường, Quần Anh, Trà Lũ); đóng góp khoa học kỹ thuật, kiến trúc nhà thờ và chữ Quốc ngữ (Alexandre de Rhodes).",
          ],
        },
      ],
      keyConcepts: [
        { term: "Tứ bất tử", definition: "4 vị thánh bất tử: Tản Viên, Thánh Gióng, Chử Đồng Tử, Liễu Hạnh.", ref: "tr. 42" },
        { term: "Tứ diệu đế", definition: "4 chân lý của Phật giáo: Khổ đế, Tập đế, Diệt đế, Đạo đế (Bát chánh đạo).", ref: "tr. 42" },
        { term: "Tứ thư – Ngũ kinh", definition: "Kinh điển Nho giáo: Tứ thư (Luận ngữ, Đại học, Trung dung, Mạnh tử) & Ngũ kinh (Thi, Thư, Lễ, Dịch, Xuân Thu).", ref: "tr. 45" },
      ],
    },
    {
      id: "ch2-l4",
      chapterId: "ch2",
      order: 4,
      title: "Phong tục tập quán",
      subtitle: "Hôn nhân, Tang ma, Lễ Tết và Lễ hội truyền thống",
      refPages: "Mục 3.3.2 / 2.3.2 (tr. 47–51)",
      estimatedMinutes: 20,
      objectives: [
        "Giải thích ý nghĩa văn hóa của các nghi lễ hôn nhân (nộp cheo, bánh phu thê, mẹ chồng ôm bình vôi).",
        "Hiểu triết lý âm dương, thái cực – lưỡng nghi trong phong tục tang ma (tên hèm, phạm hàm, bát cơm quả trứng).",
        "Phân biệt hệ thống Lễ Tết (thời gian) và Lễ hội (không gian).",
      ],
      sections: [
        {
          id: "ch2-l4-s1",
          title: "Phong tục Hôn nhân và Tang ma",
          content: [
            "Hôn nhân là việc của hai họ, chú trọng năng lực sinh sản và làm lợi cho gia đình. Các tục: lễ vấn danh; giã cối đón dâu; trải chiếu đôi âm dương; nộp cheo (cheo nội, cheo ngoại gấp 2–3 lần); trao nắm đất gói muối → bánh phu thê (vuông tròn âm dương, 5 màu ngũ hành); mẹ chồng ôm bình vôi lánh sang hàng xóm (nhượng quyền nội tướng tương lai).",
            "Tang ma: Chuẩn bị cỗ thọ (áo quan), sinh phần; đặt tên hèm (tên cúng cơm tránh cô hồn); lễ mộc dục (tắm gội), phạm hàm (gạo nếp + 3 đồng tiền đi đò); rắc vàng giấy; đặt trên mộ bát cơm (đất mẹ/âm), đôi đũa tua bông (mây trời/dương) và quả trứng (thái cực sinh lưỡng nghi, cầu sớm đầu thai).",
          ],
        },
        {
          id: "ch2-l4-s2",
          title: "Phong tục Lễ Tết và Lễ hội",
          content: [
            "Lễ Tết phân bố theo thời gian (chu trình âm dương khép kín): Tết Nguyên Đán (đại đoàn viên, lì xì thêm tuổi), Thượng Nguyên (rằm tháng Giêng; ngày 9 vía Trời, ngày 10 vía Đất), Hàn Thực (3/3), Đoan Ngọ (5/5 – Tết giết sâu bọ), Ngâu (7/7), Trung Nguyên (rằm tháng Bảy – Vu Lan), Trung Thu (rằm tháng Tám), Hạ Nguyên (rằm tháng Mười – cơm mới), Ông Táo (23 tháng Chạp: 2 mũ ông, 1 mũ bà).",
            "Lễ hội phân bố theo không gian, gồm 3 loại: quan hệ với tự nhiên (cầu mưa, xuống đồng, đâm trâu), với xã hội (Đền Hùng, Gióng, Kiếp Bạc) và đời sống cộng đồng (Chùa Hương, Phủ Giày). Phần Hội gồm các trò chơi gắn với ước vọng cầu mưa (đốt pháo), cầu cạn (thả diều), phồn thực (ném còn, bắt chạch), rèn luyện khéo léo & sức khỏe.",
          ],
        },
      ],
      keyConcepts: [
        { term: "Cheo nội / Cheo ngoại", definition: "Lệ phí cưới nộp cho làng bên gái; cưới ngoài làng nộp gấp 2–3 lần cheo nội.", ref: "tr. 48" },
        { term: "Lễ phạm hàm", definition: "Bỏ nhúm gạo nếp và 3 đồng tiền vào miệng người mất trước khi khâm liệm.", ref: "tr. 49" },
      ],
    },
    {
      id: "ch2-l5",
      chapterId: "ch2",
      order: 5,
      title: "Văn hóa nghệ thuật & Tư tưởng học thuật",
      subtitle: "Ngôn ngữ, Văn học, Sân khấu, Tạo hình, Triết lý Âm dương & Khoa học",
      refPages: "Mục 2.3.3 – 2.3.4 (tr. 51–62)",
      estimatedMinutes: 25,
      objectives: [
        "Nắm vững tiến trình chữ viết (Hán, Nôm, Quốc ngữ) và đặc trưng giao tiếp ('xưng khiêm hô tôn', biểu trưng, biểu cảm, động).",
        "Phân biệt các loại hình sân khấu (rối nước, chèo, tuồng) và hội họa (tranh Đông Hồ, Hàng Trống).",
        "Hiểu triết lý âm dương lưỡng phân – lưỡng hợp, tư duy số lẻ và các thành tựu sử học, y học, thiên văn, KHKT.",
      ],
      sections: [
        {
          id: "ch2-l5-s1",
          title: "2.3.3. Ngôn ngữ, Văn học, Sân khấu và Tạo hình",
          content: [
            "Chữ viết: Nghi vấn chữ viết Việt cổ; chữ Hán (Sĩ Nhiếp); chữ Nôm (TK XIII, Nguyễn Thuyên); chữ Quốc ngữ (TK XVII, Từ điển Việt–Bồ–La 1651 của Alexandre de Rhodes).",
            "Giao tiếp người Việt: Vừa thích giao tiếp vừa rụt rè (do tính cộng đồng và tự trị); trọng tình hơn lý; trọng danh dự; tế nhị ('vòng vo tam quốc'), hay cười; xưng hô thân mật hóa, xã hội hóa, theo nguyên tắc 'xưng khiêm hô tôn'. Ngôn từ giàu tính biểu trưng (số ước lệ, câu đối), biểu cảm (từ láy, hư từ) và tính động linh hoạt (ngữ pháp ngữ nghĩa, chuộng động từ).",
            "Sân khấu & Tạo hình: Múa rối nước (thủy đình, chú Tễu); Chèo (dân gian, hề chèo); Tuồng (lịch sử, kép đỏ trung nghĩa / kép đen dũng mãnh / kép trắng gian nịnh). Hội họa: Tranh Đông Hồ (chất phác, dân dã) và Tranh Hàng Trống (tinh tế, thị dân, thờ cúng).",
          ],
        },
        {
          id: "ch2-l5-s2",
          title: "2.3.4. Tư tưởng học thuật",
          content: [
            "Triết lý âm dương – lưỡng phân lưỡng hợp: Từ cặp Mẹ–Cha, Đất–Trời suy ra các cặp đối lập; vật tổ Tiên–Rồng, Đất–Nước, ông Tơ–bà Nguyệt, Phật Ông–Phật Bà, biểu tượng vuông–tròn. Hai hướng phát triển: số chẵn (Lưỡng nghi → Tứ tượng → Bát quái) và số lẻ đặc thù nông nghiệp phương Nam (Tam tài 3, Ngũ hành 5, số 18, 27, 36; đồng thời kiêng 3, 5, 7).",
            "Khoa học truyền thống: Sử học (Lê Văn Hưu, Ngô Sĩ Liên, Lê Quý Đôn, Quốc sử quán); Địa lý (Dư địa chí, Hồng Đức bản đồ, Gia Định thành thông chí); Y học (Phạm Bân, Tuệ Tĩnh với Nam dược thần hiệu, Hải Thượng Lãn Ông); Thiên văn (Đặng Lộ chế Lung linh nghi, Trần Nguyên Đán); KHKT (Lương Thế Vinh – Đại thành toán pháp, Vũ Hữu, Nguyễn An, Hồ Nguyên Trừng).",
          ],
        },
      ],
      keyConcepts: [
        { term: "Xưng khiêm hô tôn", definition: "Nguyên tắc xưng hô của người Việt: gọi mình khiêm nhường, gọi đối tượng tôn kính.", ref: "tr. 53" },
        { term: "Kép đỏ / đen / trắng", definition: "Màu hóa trang sân khấu tuồng: đỏ (trung nghĩa), đen (dũng mãnh), trắng (gian nịnh).", ref: "tr. 57" },
      ],
    },
  ],
  keyConcepts: [
    { term: "Cơ cấu bữa ăn Việt", definition: "Cơm – Rau – Cá (nước mắm) – Thịt; tính tổng hợp, cộng đồng, linh hoạt âm dương.", ref: "tr. 31–32" },
    { term: "Lệ làng vs Phép nước", definition: "Lệ làng mềm dẻo đối trọng phép nước cứng rắn, thỏa hiệp qua Hương ước.", ref: "tr. 39" },
    { term: "Tứ bất tử", definition: "Tản Viên, Thánh Gióng, Chử Đồng Tử, Liễu Hạnh.", ref: "tr. 42" },
    { term: "Xưng khiêm hô tôn", definition: "Nghi thức lời nói khiêm nhường bản thân, tôn kính người đối thoại.", ref: "tr. 53" },
  ],
  historicalEvents: [
    { period: "1070", title: "Lập Văn Miếu", description: "Lý Thánh Tông lập Văn Miếu thờ Chu Công, Khổng Tử — dấu mốc chính thức tiếp nhận Nho giáo." },
    { period: "1533", title: "Đạo Gia tô du nhập", description: "Giáo sĩ I-nê-khu truyền đạo tại Ninh Cường, Quần Anh, Trà Lũ." },
    { period: "1651", title: "Từ điển Việt–Bồ–La", description: "Alexandre de Rhodes xuất bản từ điển đánh dấu bước ngoặt chữ Quốc ngữ." },
  ],
  mindMap: {
    id: "ch2-root",
    label: "Chương 2: Các thành tố Văn hóa Việt Nam",
    children: [
      {
        id: "ch2-m1",
        label: "2.1 Văn hóa vật chất",
        children: [
          { id: "ch2-m1-1", label: "Ẩm thực: Cơm–Rau–Cá–Thịt, tổng hợp, âm dương" },
          { id: "ch2-m1-2", label: "Trang phục: Chất liệu thực vật, màu âm/dương" },
          { id: "ch2-m1-3", label: "Cư trú: Nhà sàn/mái cong, hướng Nam, khung mộng" },
          { id: "ch2-m1-4", label: "Giao thông: Nam di chu, Bắc di mã" },
        ],
      },
      {
        id: "ch2-m2",
        label: "2.2 Văn hóa xã hội",
        children: [
          { id: "ch2-m2-1", label: "Gia đình (2–3 thế hệ) & Gia tộc (9 thế hệ)" },
          { id: "ch2-m2-2", label: "Làng xã: Tự quản, hương ước, Thành hoàng" },
          { id: "ch2-m2-3", label: "Quốc gia: Quốc hiệu & Quân chủ thân dân" },
        ],
      },
      {
        id: "ch2-m3",
        label: "2.3 Văn hóa tinh thần",
        children: [
          { id: "ch2-m3-1", label: "Tín ngưỡng (Phồn thực, Mẫu, Tứ bất tử) & 4 Tôn giáo" },
          { id: "ch2-m3-2", label: "Phong tục: Hôn nhân, Tang ma, Lễ Tết – Lễ hội" },
          { id: "ch2-m3-3", label: "Nghệ thuật: Ngôn từ, Văn học, Chèo/Tuồng/Rối, Đông Hồ" },
          { id: "ch2-m3-4", label: "Tư tưởng: Âm dương, Số lẻ, Sử – Y – Thiên văn" },
        ],
      },
    ],
  },
  flashcards: [
    {
      id: "fc-2-1",
      chapterId: "ch2",
      lessonId: "ch2-l1",
      front: "Ba đặc trưng cơ bản của văn hóa ẩm thực Việt Nam là gì?",
      back: "Tính tổng hợp (ngũ chất, ngũ vị, ngũ sắc), tính cộng đồng (ăn chung, lời chào cao hơn mâm cỗ) và tính linh hoạt, biện chứng âm dương (đôi đũa, 5 mức hàn–nhiệt–ôn–bình–trung tính).",
      ref: "Mục 2.1.1, tr. 32",
    },
    {
      id: "fc-2-2",
      chapterId: "ch2",
      lessonId: "ch2-l1",
      front: "Vì sao ngôi nhà Việt truyền thống ưu tiên hướng Nam hoặc Đông Nam?",
      back: "Để tránh nắng nóng phương Tây, bão từ phương Đông và gió lạnh phương Bắc, đồng thời đón gió mát từ phương Nam vào mùa nóng.",
      ref: "Mục 2.1.3, tr. 34",
    },
    {
      id: "fc-2-3",
      chapterId: "ch2",
      lessonId: "ch2-l2",
      front: "Phân biệt 'Làng' và 'Xã' trong tổ chức nông thôn truyền thống?",
      back: "Xã là đơn vị hành chính nhà nước (có thể gồm một hoặc nhiều làng); Làng là cộng đồng xã hội dân gian cố kết chặt chẽ, tự quản (Hội đồng kỳ mục, hương ước, Thành hoàng).",
      ref: "Mục 2.2.2, tr. 38–39",
    },
    {
      id: "fc-2-4",
      chapterId: "ch2",
      lessonId: "ch2-l3",
      front: "Hệ thống Tứ bất tử và Tứ pháp trong tín ngưỡng dân gian gồm những ai?",
      back: "Tứ bất tử: Tản Viên, Thánh Gióng, Chử Đồng Tử, Liễu Hạnh. Tứ pháp (chùa Dâu): Pháp Vân, Pháp Vũ, Pháp Lôi, Pháp Điện.",
      ref: "Mục 2.3.1, tr. 41–42",
    },
    {
      id: "fc-2-5",
      chapterId: "ch2",
      lessonId: "ch2-l4",
      front: "Ý nghĩa của bánh phu thê (su sê) và tục mẹ chồng ôm bình vôi khi đón dâu?",
      back: "Bánh phu thê hình tròn bọc khuôn vuông biểu trưng triết lý âm dương và ngũ hành (5 màu), cầu sự vẹn toàn. Mẹ chồng ôm bình vôi lánh đi là ý nhượng quyền 'nội tướng' tương lai cho con dâu.",
      ref: "Mục 3.3.2, tr. 48",
    },
    {
      id: "fc-2-6",
      chapterId: "ch2",
      lessonId: "ch2-l5",
      front: "Ý nghĩa 3 màu hóa trang của vai kép trong nghệ thuật Tuồng?",
      back: "Kép đỏ (trung nghĩa), kép đen (dũng mãnh, nóng nảy), kép trắng (gian nịnh).",
      ref: "Mục 2.3.3.4, tr. 57",
    },
  ],
};
