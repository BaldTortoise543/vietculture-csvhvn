import type { Chapter } from "@/types/course";

export const CHAPTER_1: Chapter = {
  id: "ch1",
  number: 1,
  title: "Văn hóa học và Văn hóa Việt Nam",
  subtitle: "Dẫn luận Văn hóa học, Định vị & Diễn trình lịch sử Văn hóa Việt Nam",
  description:
    "Khái niệm văn hóa, văn minh, văn hiến, văn vật; đặc trưng, chức năng, cấu trúc 4 tiểu hệ; định vị địa–văn hóa, nhân học, tôn giáo và diễn trình lịch sử từ Tiền sử đến nay.",
  refPages: "Tr. 3–30 & Phụ lục tr. 82–101",
  accentColor: "purple",
  introduction:
    "Chương 1 trang bị hệ thống khái niệm nền tảng của Văn hóa học (nguồn gốc Đông – Tây, các định nghĩa kinh điển, phân biệt văn hóa – văn hiến – văn vật – văn minh, 4 đặc trưng, 4 chức năng, 4 tiểu hệ và phương pháp nghiên cứu) và vận dụng để định vị Văn hóa Việt Nam trên bình diện địa – văn hóa, nhân học – văn hóa, tôn giáo, giao lưu tiếp biến cũng như phác họa toàn bộ diễn trình lịch sử từ Tiền sử đến thời kỳ đổi mới, hội nhập.",
  objectives: [
    "Phân biệt được nguồn gốc, nội hàm của các khái niệm: Văn hóa, Văn hiến, Văn vật, Văn minh.",
    "Trình bày được 4 đặc trưng, 4 chức năng và mô hình cấu trúc 4 tiểu hệ (8 vi hệ) của văn hóa.",
    "Vận dụng các phương pháp Địa – văn hóa, Nhân học – văn hóa, Tôn giáo và Giao lưu tiếp biến để định vị Văn hóa Việt Nam.",
    "Nắm vững các giai đoạn diễn trình lịch sử Văn hóa Việt Nam từ Tiền sử – Sơ sử đến 1945–nay và vấn đề bản sắc trong toàn cầu hóa.",
  ],
  lessons: [
    {
      id: "ch1-l1",
      chapterId: "ch1",
      order: 1,
      title: "Dẫn luận Văn hóa học",
      subtitle: "Khái niệm cơ bản, đặc trưng, chức năng, cấu trúc và phương pháp nghiên cứu",
      refPages: "Mục 1.1.1 – 1.1.5 (tr. 3–10)",
      estimatedMinutes: 20,
      objectives: [
        "Hiểu nguồn gốc từ 'văn hóa' ở phương Đông (tiếng Hán) và phương Tây (Latinh Cultus).",
        "So sánh các định nghĩa của E.B. Tylor, F. Boas, Hồ Chí Minh, Phạm Văn Đồng, UNESCO (1994), Trần Ngọc Thêm, Phan Ngọc.",
        "Phân biệt Văn hóa – Văn hiến – Văn vật – Văn minh theo Bảng 1.",
        "Nắm vững 4 đặc trưng, 4 chức năng, 4 tiểu hệ văn hóa và các phương pháp nghiên cứu.",
      ],
      sections: [
        {
          id: "ch1-l1-s1",
          title: "1.1.1. Nguồn gốc và các định nghĩa về Văn hóa",
          content: [
            "Ở phương Đông, từ 'văn hóa' bắt nguồn từ tiếng Hán cổ: 'Văn' là vẻ đẹp, 'Hóa' là giáo hóa, dạy dỗ, sửa đổi, biến đổi. Gộp lại có nghĩa gốc là 'làm cho đẹp, trở thành đẹp đẽ'.",
            "Ở phương Tây, từ văn hóa xuất hiện khoảng thế kỷ III TCN, bắt nguồn từ chữ Latinh 'Cultus' nghĩa gốc là trồng trọt, cày cấy, vun trồng; sau mở rộng thành 'Cultus animi' (vun trồng tinh thần, bồi dưỡng tâm hồn) → Culture (Anh, Pháp), Kultur (Đức), Kultura (Nga).",
            "Năm 1952, A.L. Kroeber và Kluckhohn xuất bản cuốn 'Culture, a critical review of concept and definitions' trích lục khoảng 160 định nghĩa về văn hóa.",
            "E.B. Tylor (1871, Văn hóa nguyên thủy) đưa ra định nghĩa mang tính 'bách khoa toàn thư', đồng nhất văn hóa và văn minh. Chủ tịch Hồ Chí Minh cũng định nghĩa toàn diện các sáng tạo, phát minh của loài người vì lẽ sinh tồn và mục đích cuộc sống.",
            "UNESCO (1994) phân biệt nghĩa rộng (phức hệ đặc trưng tinh thần, vật chất, tri thức, tình cảm, lối sống, quyền cơ bản, giá trị, truyền thống) và nghĩa hẹp (tổng thể hệ thống biểu trưng chi phối ứng xử và giao tiếp).",
          ],
          highlights: [
            "Trần Ngọc Thêm: Văn hóa là một hệ thống hữu cơ các giá trị vật chất và tinh thần do con người sáng tạo và tích lũy qua thực tiễn tương tác với môi trường tự nhiên và xã hội.",
            "Phan Ngọc: Văn hóa là mối quan hệ giữa thế giới biểu tượng trong óc với thế giới thực tại, biểu hiện thành 'một kiểu lựa chọn riêng'.",
          ],
        },
        {
          id: "ch1-l1-s2",
          title: "1.1.2. Phân biệt Văn hóa, Văn hiến, Văn vật, Văn minh",
          content: [
            "Bảng so sánh của GS. Trần Ngọc Thêm giúp phân định rạch ròi 4 khái niệm gần gũi trong tiếng Việt:",
          ],
          table: {
            headers: ["Tiêu chí", "Văn hóa", "Văn hiến", "Văn vật", "Văn minh"],
            rows: [
              [
                "Giá trị",
                "Vật chất lẫn tinh thần",
                "Thiên về giá trị tinh thần (hiền tài)",
                "Thiên về giá trị vật chất (nhân tài, hiện vật)",
                "Thiên về vật chất – kỹ thuật",
              ],
              [
                "Thời gian",
                "Có bề dày lịch sử",
                "Có bề dày lịch sử",
                "Có bề dày lịch sử",
                "Lát cắt đồng đại (trình độ phát triển)",
              ],
              ["Phạm vi", "Có tính dân tộc", "Có tính dân tộc", "Có tính dân tộc", "Có tính quốc tế"],
              [
                "Nguồn gốc",
                "Gắn phương Đông nông nghiệp",
                "Gắn phương Đông nông nghiệp",
                "Gắn phương Đông nông nghiệp",
                "Gắn phương Tây đô thị (civitas)",
              ],
            ],
          },
        },
        {
          id: "ch1-l1-s3",
          title: "1.1.3. Đặc trưng, chức năng và cấu trúc 4 tiểu hệ",
          content: [
            "4 đặc trưng gắn liền 4 chức năng: (1) Tính hệ thống (hàng đầu) → Chức năng tổ chức xã hội; (2) Tính giá trị (phân biệt văn hóa với phi văn hóa) → Chức năng điều chỉnh xã hội; (3) Tính lịch sử (duy trì bằng truyền thống) → Chức năng giáo dục (chức năng phái sinh: đảm bảo tính kế tục lịch sử); (4) Tính nhân sinh (phân biệt với tự nhiên) → Chức năng giao tiếp (ngôn ngữ là hình thức, văn hóa là nội dung).",
            "Cấu trúc hệ thống văn hóa (Bảng 2) gồm 4 tiểu hệ, mỗi tiểu hệ có 2 vi hệ: (1) Văn hóa nhận thức (vũ trụ, con người); (2) Văn hóa tổ chức cộng đồng (đời sống tập thể, đời sống cá nhân); (3) Văn hóa ứng xử với môi trường tự nhiên (tận dụng, đối phó); (4) Văn hóa ứng xử với môi trường xã hội (tận dụng, đối phó).",
          ],
        },
        {
          id: "ch1-l1-s4",
          title: "1.1.4 – 1.1.5. Đối tượng và Phương pháp nghiên cứu",
          content: [
            "E.B. Tylor đặt nền móng (1871), nhưng công sáng lập Văn hóa học như một khoa học độc lập thuộc về nhà nhân học Hoa Kỳ Leslie Alvin White (1900–1975) với các tác phẩm năm 1949, 1959, 1973.",
            "Phương pháp chung: Hệ thống – chỉnh thể, Liên ngành, Lịch sử (lịch đại – theo chiều thời gian), Lôgich (đồng đại – không gian, thời gian cụ thể).",
            "Phương pháp chuyên biệt: Nhân học văn hóa (đặc trưng tộc người), Sử học văn hóa, Xã hội học văn hóa (định lượng & định tính), Kinh tế học văn hóa (cơ sở kinh tế – xã hội quy định bản chất văn hóa).",
          ],
        },
      ],
      keyConcepts: [
        { term: "Cultus / Cultus animi", definition: "Tiếng Latinh: trồng trọt, vun trồng → vun trồng tinh thần, trí tuệ.", ref: "tr. 3" },
        { term: "Văn hiến", definition: "Giá trị tinh thần do những người có tài đức chuyển tải (văn = văn hóa, hiến = hiền tài).", ref: "tr. 5" },
        { term: "Văn vật", definition: "Truyền thống văn hóa tốt đẹp thể hiện qua đội ngũ nhân tài và hiện vật lịch sử.", ref: "tr. 5" },
        { term: "L.A. White", definition: "Nhà nhân học Mỹ sáng lập Văn hóa học là môn khoa học độc lập.", ref: "tr. 6" },
      ],
    },
    {
      id: "ch1-l2",
      chapterId: "ch1",
      order: 2,
      title: "Khái niệm và Định vị Văn hóa Việt Nam",
      subtitle: "54 tộc người, Địa – văn hóa, Nhân học – văn hóa, Tôn giáo và Giao lưu tiếp biến",
      refPages: "Mục 1.2.1 – 1.2.2.4 (tr. 10–14)",
      estimatedMinutes: 18,
      objectives: [
        "Hiểu bản chất 'thống nhất trong sự đa dạng' của cộng đồng 54 tộc người Việt Nam.",
        "Phân tích được các phẩm chất văn hóa Việt Nam qua góc nhìn Địa – văn hóa Đông Nam Á.",
        "Trình bày 3 giai đoạn hình thành chủng tộc và quá trình hình thành tiếng Việt.",
        "Giải thích vai trò của tôn giáo (Tam giáo đồng nguyên) và các luồng giao lưu tiếp biến.",
      ],
      sections: [
        {
          id: "ch1-l2-s1",
          title: "1.2.1. Văn hóa Việt Nam — Thống nhất trong đa dạng",
          content: [
            "Việt Nam là quốc gia đa tộc người gồm 54 tộc người, trong đó tộc người Kinh (Việt) đóng vai trò chủ thể (chiếm gần 90% dân số). Chỉnh thể văn hóa Việt Nam bao gồm 54 sắc thái văn hóa vừa có tính thống nhất, vừa có tính đa dạng.",
            "Nền tảng bắt đầu từ thời Tiền sử và Sơ sử, tạo nên các hằng số văn hóa và bản sắc văn hóa Việt Nam.",
          ],
        },
        {
          id: "ch1-l2-s2",
          title: "1.2.2.1. Định vị Địa – văn hóa",
          content: [
            "Không gian văn hóa Việt Nam được định hình trên nền không gian văn hóa khu vực Đông Nam Á (nhiệt độ, độ ẩm cao, gió mùa) quy định loại hình nông nghiệp lúa nước (khác văn hóa khô mạch phía Bắc sông Dương Tử), sống định cư, đề cao vai trò phụ nữ (chế độ mẫu hệ) và sùng bái phồn thực.",
            "Điều kiện địa lý riêng của Việt Nam tạo ra: (1) Ứng xử mềm dẻo, thích nghi cao với môi trường nước; (2) Tính dung chấp cao do là cửa ngõ giao thông Đông Nam Á; (3) Ít công trình kiến trúc đồ sộ (trừ đê điều, thủy lợi) vì vùng đất trẻ lấn biển; (4) Nghệ thuật gắn với sông nước: chèo, múa rối nước, đua thuyền.",
          ],
        },
        {
          id: "ch1-l2-s3",
          title: "1.2.2.2 – 1.2.2.4. Nhân học, Tôn giáo và Giao lưu tiếp biến",
          content: [
            "Chủng tộc (3 giai đoạn): ~10.000 năm trước (đồ đá giữa), dòng Mongoloid từ Himalaya hợp chủng với Melanesien (Australoid) tạo thành chủng Indonesien; ~5.000 năm trước (cuối đá mới – đầu đồng), tiếp xúc Mongoloid phương Bắc tạo thành chủng Nam – Á, sau chia tách thành cộng đồng Bách Việt (phía Nam có nhóm Nam Đảo: Chăm, Giarai, Êđê, Churu, Hroi).",
            "Ngôn ngữ: Thổ ngữ Bách Việt hòa hợp thành ngôn ngữ Việt – Mường (gồm yếu tố Môn – Khơme, Tày – Thái) → hấp thụ Hán ngữ (từ Hán – Việt) → giao lưu phương Tây tạo chữ Quốc ngữ.",
            "Tôn giáo: Christopher Dawson (1889–1970) là ông tổ định vị văn hóa bằng tôn giáo. Ở Việt Nam, quan điểm phổ biến là 'Tam giáo đồng nguyên' (Nho – Phật – Đạo) trong đó Phật giáo giữ vai trò cơ sở, chất dung môi.",
            "Giao lưu tiếp biến: Chămpa (Trung Bộ) và Óc Eo (Nam Bộ); Trung Hoa (cưỡng chế: xâm lược, đô hộ, đồng hóa); Ấn Độ (hòa bình, tự nguyện); Phương Tây (buôn bán, Pháp, Mỹ).",
          ],
        },
      ],
      keyConcepts: [
        { term: "Chủng Indonesien", definition: "Hình thành ~10.000 năm trước do Mongoloid hợp chủng với Melanesien bản địa.", ref: "tr. 12" },
        { term: "Bách Việt", definition: "Cộng đồng cư dân từ phía nam sông Dương Tử tới Bắc Trung Bộ, tách từ chủng Nam – Á (~5.000 năm trước).", ref: "tr. 12" },
        { term: "Tam giáo đồng nguyên", definition: "Sự dung hòa Nho – Phật – Đạo ở Việt Nam, lấy Phật giáo làm dung môi.", ref: "tr. 13" },
      ],
    },
    {
      id: "ch1-l3",
      chapterId: "ch1",
      order: 3,
      title: "Diễn trình lịch sử Văn hóa Việt Nam",
      subtitle: "Từ Tiền sử – Sơ sử, Bắc thuộc, Tự chủ, 1858–1945 đến 1945–nay",
      refPages: "Mục 1.2.3.1 – 1.2.3.5 (tr. 14–29)",
      estimatedMinutes: 30,
      objectives: [
        "Phân biệt được 3 nền văn hóa Tiền sử (Núi Đọ, Sơn Vi, Hòa Bình) và 3 trung tâm Sơ sử (Đông Sơn, Sa Huỳnh, Đồng Nai).",
        "Hiểu đặc trưng đấu tranh Hán hóa – chống Hán hóa thời Bắc thuộc và bản sắc văn hóa Chămpa, Óc Eo.",
        "Nắm vững 3 lần phục hưng văn hóa thời Tự chủ (Lý–Trần, Hậu Lê, TK XVIII).",
        "Trình bày các biến đổi văn hóa giai đoạn 1858–1945 và 1945–nay.",
      ],
      sections: [
        {
          id: "ch1-l3-s1",
          title: "1.2.3.1. Thời Tiền sử và Sơ sử (đến thế kỷ I TCN)",
          content: [
            "Tiền sử: Dấu tích người – vượn ở Thẩm Khuyên, Thẩm Hai (Lạng Sơn), Thẩm Ồm (Nghệ An); người hiện đại Homo sapiens ở hang Hùm (Yên Bái), Kéo Lèng (Lạng Sơn). Ba nền văn hóa tiêu biểu: Núi Đọ (~300.000 năm, sơ kỳ đá cũ, Thanh Hóa); Sơn Vi (30.000–11.000 năm, hậu kỳ đá cũ, Phú Thọ); Hòa Bình (~1 vạn năm, đá mới, làm gốm, trồng trọt, chuyển từ kinh tế khai thác sang sản xuất, hình vẽ vách hang Đồng Nội).",
            "Sơ sử (~4.000 năm, kim khí): 3 trung tâm lớn: (1) Văn hóa Đông Sơn (miền Bắc) – cốt lõi người Việt cổ, Nhà nước Văn Lang – Âu Lạc, văn minh sông Hồng, công xã nông thôn, thể kết hợp 'Nhà – Làng – Nước', bữa ăn Cơm – Rau – Cá, tư duy lưỡng phân, biểu tượng Trống đồng Đông Sơn; (2) Văn hóa Sa Huỳnh (miền Trung, Quảng Ngãi) – tiền nhân tố Chămpa, đặc trưng mai táng chum gốm; (3) Văn hóa Đồng Nai (miền Nam) – tiền đề Óc Eo/Phù Nam, tín ngưỡng bái vật giáo, bộ đàn đá hơn 60 thanh.",
          ],
        },
        {
          id: "ch1-l3-s2",
          title: "1.2.3.2. Thiên niên kỷ đầu Công nguyên (Bắc thuộc, Chămpa, Óc Eo)",
          content: [
            "Thời Bắc thuộc và chống Bắc thuộc (179 TCN Triệu Đà chiếm Âu Lạc – 938 chiến thắng Ngô Quyền): Năm 111 TCN nhà Hán đổi Âu Lạc thành châu Giao Chỉ (7 quận). Hai xu hướng đấu tranh: Hán hóa và chống Hán hóa. Người Việt 'mất nước chứ không mất làng', giữ tiếng mẹ đẻ, sáng tạo chữ Nôm. Phật giáo du nhập trực tiếp từ Ấn Độ vào trung tâm Luy Lâu (cùng Lạc Dương, Bành Thành).",
            "Văn hóa Chămpa (TK II – XV): Nền kinh tế đa thành phần, phát hiện lúa Chiêm chịu hạn (bạch điền, xích điền). Bàlamôn giáo (Siva giáo) hòa trộn tín ngưỡng phồn thực thờ Linga. Tháp Chàm (kalăn = lăng mộ thờ vua và thần bảo trợ) nên nội thất chật hẹp. Nhạc cụ: trống Baranưng, trống Kynăng, kèn Saranai.",
            "Văn hóa Óc Eo (khai quật 1944 ở cánh đồng Giồng Cát – Giồng Xoài, An Giang): Gắn với vương quốc Phù Nam (TK II–VII), tàn lụi TK VIII. Ở nhà sàn, nghề chế tác trang sức vàng rất tinh xảo, ảnh hưởng mạnh văn hóa Ấn Độ (Phật giáo là 'mẫu số chung').",
          ],
        },
        {
          id: "ch1-l3-s3",
          title: "1.2.3.3. Thời tự chủ (938–1858) — 3 lần phục hưng văn hóa",
          content: [
            "Lần 1 — Thời Lý – Trần: Dời đô về Thăng Long (61 phường), chùa Một Cột, tháp Báo Thiên. Hệ tư tưởng 'Tam giáo đồng nguyên' khai phóng. Xây Văn Miếu (1070), mở Quốc Tử Giám (1076). Văn học chữ Hán và chữ Nôm hình thành.",
            "Lần 2 — Thời Minh thuộc (1407–1427) và Hậu Lê (TK XV): Sau khởi nghĩa Lam Sơn, Nho giáo (ảnh hưởng Tống Nho) chiếm vị trí độc tôn. Thăng Long chia lại 36 phường. Bia tiến sĩ Văn Miếu; Quốc âm thi tập (Nguyễn Trãi); Hý phường phả lục (Lương Thế Vinh, 1501); đình làng trở thành công sở; Bộ luật Hồng Đức (721 điều, 6 quyển, 16 chương).",
            "Lần 3 — Thế kỷ XVI đến 1858: Phân liệt Trịnh – Nguyễn, Nho giáo suy thoái. Kitô giáo du nhập (1533), chữ Quốc ngữ hình thành từ TK XVII. Văn học chữ Nôm và thể lục bát, song thất lục bát đạt đỉnh cao (Truyện Kiều, Cung oán ngâm...). Kiến trúc Kinh đô Huế và lăng tẩm nhà Nguyễn.",
          ],
        },
        {
          id: "ch1-l3-s4",
          title: "1.2.3.4 – 1.2.3.5. Giai đoạn 1858–1945 và 1945–nay",
          content: [
            "1858–1945: Thực dân Pháp xâm lược (1858), duy trì song song quan hệ tư bản thực dân và phong kiến. Hai đặc trưng: tiếp xúc cưỡng bức Việt–Pháp và giao lưu tự nhiên Đông–Tây. Chuyển biến tư tưởng (Phan Bội Châu, Nguyễn Ái Quốc và sự ra đời ĐCSVN). Đô thị chuyển sang công–thương nghiệp; báo chí và văn học chữ Quốc ngữ phát triển (đề cao cái tôi cá nhân).",
            "1945–nay: Cách mạng tháng Tám (2/9/1945), Toàn quốc kháng chiến (19/12/1945), Hiệp định Giơnevơ (21/7/1954), Thống nhất (1975). Phát triển văn hóa nghệ thuật chuyên nghiệp (phim Cánh đồng hoang đoạt giải quốc tế); bảo tồn và chỉnh lý nghệ thuật truyền thống. Miền Bắc giao lưu phe XHCN; miền Nam giao lưu cưỡng bức với Mỹ (1954–1975); sau 1975 giao lưu tự nhiên, tự giác rộng mở.",
          ],
        },
      ],
      keyConcepts: [
        { term: "Văn hóa Hòa Bình", definition: "Tiêu biểu thời đại đá mới (~1 vạn năm), biết làm gốm, trồng trọt, chuyển từ khai thác sang sản xuất.", ref: "tr. 14–15" },
        { term: "Kalăn", definition: "Tên gọi tháp Chàm của người Chăm, nghĩa gốc là lăng mộ thờ vua và thần bảo trợ.", ref: "tr. 22" },
        { term: "Bộ luật Hồng Đức", definition: "Bộ luật tiêu biểu thời Hậu Lê gồm 721 điều, 6 quyển, 16 chương.", ref: "tr. 26" },
      ],
    },
    {
      id: "ch1-l4",
      chapterId: "ch1",
      order: 4,
      title: "Văn hóa, Phát triển & Toàn cầu hóa",
      subtitle: "Phát triển bền vững, 5 quan điểm của Đảng và Bản lĩnh văn hóa Việt Nam",
      refPages: "Mục 1.2.4, 1.2.5 & Phụ lục (tr. 30, 82–101)",
      estimatedMinutes: 15,
      objectives: [
        "Phân biệt được 'tăng trưởng kinh tế' (lượng) và 'phát triển' (chất).",
        "Nắm vững 5 quan điểm cơ bản của Đảng về văn hóa và vai trò mục tiêu – động lực.",
        "Phân biệt 'phục hưng văn hóa' với 'phục cổ' và 3 tầng văn hóa Việt Nam đương đại.",
      ],
      sections: [
        {
          id: "ch1-l4-s1",
          title: "1.2.4. Văn hóa là nền tảng, mục tiêu và động lực phát triển",
          content: [
            "Tăng trưởng kinh tế đơn thuần là sự thay đổi về lượng kích thước vật chất; còn Phát triển là sự thay đổi về chất, đặt con người làm trung tâm, gắn tăng trưởng với giải quyết vấn đề xã hội, nâng cao chất lượng sống và bảo vệ môi trường.",
            "5 quan điểm của Đảng về văn hóa: (1) Nền tảng tinh thần, vừa là mục tiêu vừa là động lực; (2) Tiên tiến, đậm đà bản sắc dân tộc; (3) Thống nhất mà đa dạng trong 54 dân tộc; (4) Sự nghiệp toàn dân do Đảng lãnh đạo, trí thức giữ vai trò quan trọng; (5) Văn hóa là một mặt trận cách mạng lâu dài.",
          ],
        },
        {
          id: "ch1-l4-s2",
          title: "1.2.5. Toàn cầu hóa và Mô hình phát triển văn hóa đương đại",
          content: [
            "Văn hóa Việt Nam đương đại cùng lúc tồn tại 3 tầng văn hóa: nông nghiệp (truyền thống), công nghiệp (hiện đại) và hậu công nghiệp (hậu hiện đại).",
            "Phục hưng văn hóa là phát huy giá trị tốt đẹp nhất (yêu nước, cộng đồng, nhân ái), hoàn toàn khác với phục cổ nệ cổ.",
            "Ba trụ cột mô hình văn hóa tương thích kinh tế thị trường và hội nhập: (1) Mô hình văn hóa lý tính khoa học; (2) Mô hình văn hóa có tính chủ thể, sáng tạo; (3) Mô hình văn hóa pháp trị. Phương châm: 'hội nhập mà không hòa tan'.",
          ],
        },
      ],
      keyConcepts: [
        { term: "Tăng trưởng vs Phát triển", definition: "Tăng trưởng chỉ là lượng; Phát triển bao hàm chất, đặt con người ở trung tâm.", ref: "tr. 84" },
        { term: "Phục hưng vs Phục cổ", definition: "Phục hưng là phát huy tinh hoa dân tộc phù hợp thời đại, khác phục cổ sao chép quá khứ.", ref: "tr. 94" },
      ],
    },
  ],
  keyConcepts: [
    { term: "Văn hóa (nghĩa gốc)", definition: "Phương Đông: làm cho đẹp; Phương Tây: Cultus (trồng trọt) → Cultus animi (vun trồng tinh thần).", ref: "tr. 3" },
    { term: "Văn hiến & Văn vật", definition: "Văn hiến thiên về tinh thần (hiền tài); Văn vật thiên về vật chất (nhân tài, hiện vật).", ref: "tr. 5–6" },
    { term: "Văn minh", definition: "Thiên về vật chất – kỹ thuật, trình độ phát triển (đồng đại), tính quốc tế, gắn đô thị.", ref: "tr. 5–6" },
    { term: "4 Đặc trưng – 4 Chức năng", definition: "Hệ thống (tổ chức), Giá trị (điều chỉnh), Lịch sử (giáo dục), Nhân sinh (giao tiếp).", ref: "tr. 7–8" },
    { term: "Tam giáo đồng nguyên", definition: "Dung hòa Nho – Phật – Đạo với Phật giáo làm cơ sở, chất dung môi.", ref: "tr. 13" },
    { term: "Luy Lâu", definition: "Trung tâm Phật giáo sớm ở Giao Châu, tiếp nhận trực tiếp từ Ấn Độ theo đường biển.", ref: "tr. 19" },
  ],
  historicalEvents: [
    { period: "~300.000 năm trước", title: "Văn hóa Núi Đọ", description: "Di chỉ sơ kỳ đá cũ tại Thiệu Hóa, Thanh Hóa mở đầu thời Tiền sử." },
    { period: "30.000 – 11.000 năm", title: "Văn hóa Sơn Vi", description: "Di chỉ hậu kỳ đá cũ tại Lâm Thao, Phú Thọ." },
    { period: "~10.000 năm trước", title: "Văn hóa Hòa Bình", description: "Thời đại đá mới: biết làm gốm, trồng trọt, chuyển từ khai thác sang sản xuất." },
    { period: "~4.000 năm trước", title: "Đông Sơn – Sa Huỳnh – Đồng Nai", description: "3 trung tâm văn hóa thời đại kim khí; hình thành Văn Lang – Âu Lạc." },
    { period: "179 TCN – 938", title: "Thời kỳ Bắc thuộc & chống Bắc thuộc", description: "Triệu Đà xâm lược (179 TCN), Hán lập châu Giao Chỉ (111 TCN) đến chiến thắng Ngô Quyền (938)." },
    { period: "Thế kỷ II – XV", title: "Vương quốc Chămpa & Óc Eo", description: "Giao lưu hòa bình với văn hóa Ấn Độ ở Trung Bộ (Chămpa) và Nam Bộ (Óc Eo / Phù Nam)." },
    { period: "938 – 1858", title: "Thời tự chủ Đại Việt", description: "Ba lần phục hưng lớn: Lý–Trần (Văn Miếu 1070), Hậu Lê (Hồng Đức), cuối TK XVIII." },
    { period: "1858 – 1945", title: "Thời thực dân Pháp đô hộ", description: "Tiếp xúc cưỡng bức Việt–Pháp và giao lưu Đông–Tây, ra đời ĐCSVN, văn học Quốc ngữ." },
    { period: "1945 – nay", title: "Thời kỳ độc lập, thống nhất & đổi mới", description: "2/9/1945, 21/7/1954, 1975; xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc." },
  ],
  mindMap: {
    id: "ch1-root",
    label: "Chương 1: Văn hóa học & Văn hóa Việt Nam",
    children: [
      {
        id: "ch1-m1",
        label: "1.1 Dẫn luận Văn hóa học",
        children: [
          { id: "ch1-m1-1", label: "Nguồn gốc Đông (Hán) & Tây (Cultus)" },
          { id: "ch1-m1-2", label: "Phân biệt: Văn hóa – Văn hiến – Văn vật – Văn minh" },
          { id: "ch1-m1-3", label: "4 Đặc trưng & 4 Chức năng" },
          { id: "ch1-m1-4", label: "4 Tiểu hệ (8 Vi hệ) & Phương pháp nghiên cứu" },
        ],
      },
      {
        id: "ch1-m2",
        label: "1.2 Định vị Văn hóa Việt Nam",
        children: [
          { id: "ch1-m2-1", label: "54 tộc người: Thống nhất trong đa dạng" },
          { id: "ch1-m2-2", label: "Địa – văn hóa: ĐNÁ lúa nước, sông nước" },
          { id: "ch1-m2-3", label: "Nhân học: Indonesien → Nam Á → Bách Việt" },
          { id: "ch1-m2-4", label: "Tôn giáo (Tam giáo) & Giao lưu tiếp biến" },
        ],
      },
      {
        id: "ch1-m3",
        label: "1.3 Diễn trình lịch sử",
        children: [
          { id: "ch1-m3-1", label: "Tiền sử & Sơ sử (Đông Sơn, Sa Huỳnh, Đồng Nai)" },
          { id: "ch1-m3-2", label: "Thiên niên kỷ I (Bắc thuộc, Chămpa, Óc Eo)" },
          { id: "ch1-m3-3", label: "Tự chủ 938–1858 (Lý–Trần, Hậu Lê, XVI–1858)" },
          { id: "ch1-m3-4", label: "1858–1945 & 1945–nay (Hội nhập & Bản sắc)" },
        ],
      },
    ],
  },
  flashcards: [
    {
      id: "fc-1-1",
      chapterId: "ch1",
      lessonId: "ch1-l1",
      front: "Nghĩa gốc của từ 'Cultus' trong tiếng Latinh và 'Cultus animi' là gì?",
      back: "Cultus nghĩa gốc là trồng trọt, cày cấy, vun trồng; mở rộng thành Cultus animi chỉ sự vun trồng tinh thần, trí tuệ, bồi dưỡng tâm hồn con người.",
      ref: "Mục 1.1.1.1, tr. 3",
    },
    {
      id: "fc-1-2",
      chapterId: "ch1",
      lessonId: "ch1-l1",
      front: "Ai đặt nền móng nghiên cứu tổng thể văn hóa (1871) và ai sáng lập ngành Văn hóa học độc lập?",
      back: "E.B. Tylor (1871, Văn hóa nguyên thủy) đặt nền móng; Leslie Alvin White (1900–1975) là người có công sáng lập Văn hóa học như một môn khoa học độc lập.",
      ref: "Mục 1.1.1.3, tr. 6",
    },
    {
      id: "fc-1-3",
      chapterId: "ch1",
      lessonId: "ch1-l1",
      front: "Phân biệt nhanh: Văn hóa – Văn hiến – Văn vật – Văn minh?",
      back: "Văn hóa (vật chất + tinh thần, dân tộc, lịch sử); Văn hiến (thiên về tinh thần, hiền tài); Văn vật (thiên về vật chất, hiện vật, nhân tài); Văn minh (vật chất – kỹ thuật, đồng đại, quốc tế, đô thị).",
      ref: "Bảng 1, tr. 5–6",
    },
    {
      id: "fc-1-4",
      chapterId: "ch1",
      lessonId: "ch1-l1",
      front: "4 đặc trưng và 4 chức năng tương ứng của văn hóa là gì?",
      back: "Tính hệ thống (tổ chức xã hội); Tính giá trị (điều chỉnh xã hội); Tính lịch sử (giáo dục & kế tục lịch sử); Tính nhân sinh (giao tiếp).",
      ref: "Mục 1.1.2, tr. 7–8",
    },
    {
      id: "fc-1-5",
      chapterId: "ch1",
      lessonId: "ch1-l2",
      front: "Quá trình hình thành chủng tộc cư dân Việt Nam gồm 3 giai đoạn nào?",
      back: "~10.000 năm trước: Mongoloid + Melanesien → Indonesien; ~5.000 năm trước: tiếp xúc Mongoloid phương Bắc → Nam – Á → chia tách thành Bách Việt (phía Nam có Nam Đảo).",
      ref: "Mục 1.2.2.2, tr. 12",
    },
    {
      id: "fc-1-6",
      chapterId: "ch1",
      lessonId: "ch1-l3",
      front: "Ba trung tâm văn hóa thời đại kim khí (Sơ sử, ~4.000 năm) ở Việt Nam?",
      back: "Bắc: Văn hóa Đông Sơn (Văn Lang – Âu Lạc); Trung: Văn hóa Sa Huỳnh (tiền nhân tố Chămpa); Nam: Văn hóa Đồng Nai (tiền đề Óc Eo – Phù Nam).",
      ref: "Mục 1.2.3.1.2, tr. 15",
    },
    {
      id: "fc-1-7",
      chapterId: "ch1",
      lessonId: "ch1-l3",
      front: "Ba trung tâm Phật giáo lớn đời Hán và con đường du nhập vào Luy Lâu?",
      back: "Lạc Dương, Bành Thành và Luy Lâu (Việt Nam). Phật giáo vào Luy Lâu trực tiếp từ thương nhân và tăng sĩ Ấn Độ qua đường biển, đường sông.",
      ref: "Mục 1.2.3.2.1, tr. 19",
    },
    {
      id: "fc-1-8",
      chapterId: "ch1",
      lessonId: "ch1-l3",
      front: "Văn hóa Việt Nam thời tự chủ (938–1858) có mấy lần phục hưng lớn?",
      back: "3 lần: (1) Thời Lý – Trần; (2) Thế kỷ XV (Hậu Lê – Lê sơ); (3) Cuối thế kỷ XVIII.",
      ref: "Mục 1.2.3.3.1, tr. 23",
    },
  ],
};
