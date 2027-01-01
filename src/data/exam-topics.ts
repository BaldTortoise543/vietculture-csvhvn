import { ALL_QUESTIONS } from "@/data/questions";
import type { Difficulty, Question } from "@/types/course";

export interface ExamTopic {
  number: number;
  title: string;
  chapterId: "ch1" | "ch2" | "ch3";
  refPages: string;
  summary: string;
  keywords: string[];
  featuredIds: string[];
}

const DIFFICULTY_RANK: Record<Difficulty, number> = {
  basic: 1,
  understanding: 2,
  application: 3,
  analysis: 4,
};

export const EXAM_TOPICS: ExamTopic[] = [
  {
    number: 1,
    title: "Một số học giả tiêu biểu đề cập đến thuật ngữ Văn hóa trên thế giới và Việt Nam",
    chapterId: "ch1",
    refPages: "Mục 1.1.1.1 (tr. 3–5)",
    summary:
      "E.B. Tylor (1871, 'bách khoa toàn thư'), F. Boas (hành vi – cá nhân – tập thể – môi trường), UNESCO 1994 (nghĩa rộng & nghĩa hẹp), Hồ Chí Minh (sáng tạo vì lẽ sinh tồn), Phạm Văn Đồng (đối lập với thiên nhiên), Trần Ngọc Thêm (hệ thống hữu cơ giá trị vật chất & tinh thần), Phan Ngọc (thế giới biểu tượng & kiểu lựa chọn riêng).",
    keywords: ["Tylor", "Boas", "UNESCO", "Trần Ngọc Thêm", "Phan Ngọc", "Hồ Chí Minh", "Phạm Văn Đồng"],
    featuredIds: ["q1-151", "q1-153"],
  },
  {
    number: 2,
    title: "Người đặt nền móng cho ngành Văn hóa học trên thế giới",
    chapterId: "ch1",
    refPages: "Mục 1.1.1.3 (tr. 6)",
    summary:
      "Edward B. Tylor (cuốn 'Văn hóa nguyên thủy', 1871) đặt nền móng cho cách tiếp cận tổng thể; nhà nhân học Hoa Kỳ Leslie Alvin White (1900–1975) là người có công sáng lập Văn hóa học với tư cách môn khoa học độc lập.",
    keywords: ["nền móng", "sáng lập", "White", "Tylor", "Văn hóa học"],
    featuredIds: ["q1-152"],
  },
  {
    number: 3,
    title: "Khái niệm văn hóa, văn minh, văn hiến, văn vật",
    chapterId: "ch1",
    refPages: "Mục 1.1.1.2, Bảng 1 (tr. 5–6)",
    summary:
      "Văn hóa (vật chất + tinh thần, bề dày lịch sử, dân tộc, phương Đông nông nghiệp); Văn hiến (thiên về tinh thần, hiền tài); Văn vật (thiên về vật chất, hiện vật lịch sử); Văn minh (vật chất – kỹ thuật, trình độ phát triển đồng đại, quốc tế, phương Tây đô thị).",
    keywords: ["văn hiến", "văn vật", "văn minh", "Bảng 1"],
    featuredIds: ["q1-154"],
  },
  {
    number: 4,
    title: "Đặc trưng và chức năng của văn hóa",
    chapterId: "ch1",
    refPages: "Mục 1.1.2 (tr. 7–8)",
    summary:
      "4 đặc trưng tương ứng 4 chức năng: Tính hệ thống → Tổ chức xã hội; Tính giá trị → Điều chỉnh xã hội; Tính lịch sử → Giáo dục (và chức năng phái sinh: đảm bảo tính kế tục lịch sử); Tính nhân sinh → Giao tiếp.",
    keywords: ["tính hệ thống", "tính giá trị", "tính lịch sử", "tính nhân sinh", "chức năng"],
    featuredIds: ["q1-155"],
  },
  {
    number: 5,
    title: "Quốc hiệu Việt Nam qua các thời kỳ lịch sử",
    chapterId: "ch2",
    refPages: "Mục 2.2.3 (tr. 39)",
    summary:
      "Văn Lang (Hùng Vương) → Âu Lạc (An Dương Vương) → Vạn Xuân (Lý Bôn) → Đại Cồ Việt (Đinh) → Đại Việt (Lý–Trần–Lê, xen giữa là Đại Ngu thời Hồ) → Việt Nam → Đại Nam (triều Nguyễn). Giao Chỉ và An Nam là tên gọi mang ý khinh thị của phương Bắc.",
    keywords: ["quốc hiệu", "Văn Lang", "Vạn Xuân", "Đại Cồ Việt", "Đại Ngu", "Giao Chỉ"],
    featuredIds: ["q2-201", "q2-202"],
  },
  {
    number: 6,
    title: "Kinh đô Việt Nam qua các thời kỳ lịch sử",
    chapterId: "ch2",
    refPages: "Mục 1.2.3.1, 1.2.3.3 & 3.2.4.1 (tr. 24, 39, 73)",
    summary:
      "Phong Châu (Văn Lang) → Cổ Loa (Âu Lạc) → Hoa Lư (Đinh – Tiền Lê) → Thăng Long / Đại La (Lý – Trần – Lê, xen Tây Đô thời Hồ) → Phú Xuân / Huế (Chúa Nguyễn – Tây Sơn – nhà Nguyễn).",
    keywords: ["kinh đô", "Thăng Long", "Hoa Lư", "Cổ Loa", "Huế", "Phú Xuân"],
    featuredIds: ["q2-203"],
  },
  {
    number: 7,
    title: "Cơ cấu ăn, cơ cấu bữa ăn, đặc trưng ẩm thực Việt Nam",
    chapterId: "ch2",
    refPages: "Mục 2.1.1 (tr. 31–32)",
    summary:
      "Cơ cấu thiên về thực vật: Cơm (lúa gạo) – Rau quả (rau muống, dưa cà) – Thủy sản (cá, nước mắm) – Thịt. 3 đặc trưng: Tính tổng hợp (ngũ chất, ngũ vị, ngũ sắc), Tính cộng đồng ('ăn trông nồi...'), Tính linh hoạt & biện chứng âm dương (đôi đũa, 5 mức hàn–nhiệt–ôn–bình–trung tính).",
    keywords: ["cơ cấu bữa ăn", "ẩm thực", "tổng hợp", "đôi đũa", "nước mắm"],
    featuredIds: [],
  },
  {
    number: 8,
    title: "Đặc trưng trang phục Việt Nam",
    chapterId: "ch2",
    refPages: "Mục 2.1.2 (tr. 32–34)",
    summary:
      "Chất liệu thực vật nhẹ thoáng (gai, đay, chuối, bông, tơ tằm). Màu âm tính thường ngày (nâu Bắc, đen Nam, tím Huế); dương tính dịp lễ hội. Nữ: váy mở/kín, yếm (nâu, trắng, đào), áo tứ thân/năm thân, áo bà ba, khăn mỏ quạ/đồng tiền, nón quai thao. Nam: khố → quần lá tọa, áo the đen.",
    keywords: ["trang phục", "quần lá tọa", "yếm", "âm tính", "áo bà ba"],
    featuredIds: ["q2-204"],
  },
  {
    number: 9,
    title: "Tiêu chí chọn lựa nơi cư trú, xây dựng nhà ở",
    chapterId: "ch2",
    refPages: "Mục 2.1.3 (tr. 34–35)",
    summary:
      "Nhà sàn, mái cong hình thuyền; hướng Nam/Đông Nam tránh gió lạnh Bắc, bão Đông, nóng Tây. Phong thủy: gió vừa, nước trước nhà chảy từ từ. Vị trí: 'nhất cận thị, nhị cận lân, tam cận giang, tứ cận lộ, ngũ cận điền'. Kết cấu khung mộng linh hoạt, số lẻ ước lệ (tam quan, tam cấp, ba gian hai chái).",
    keywords: ["cư trú", "hướng Nam", "cận thị", "khung mộng", "phong thủy"],
    featuredIds: ["q2-206"],
  },
  {
    number: 10,
    title: "Biểu tượng văn hóa làng xã",
    chapterId: "ch2",
    refPages: "Mục 2.2.2 (tr. 37–39)",
    summary:
      "Không gian khép kín bên ngoài (lũy tre xanh, cổng làng) nhưng thoáng mở bên trong (đình làng, quán cầu, cây đa, giếng nước). Tính cộng đồng và tự quản chính trị (hội đồng kỳ mục lập pháp, chính quyền hành pháp, hương ước, lệ làng vs phép nước, Thành hoàng làng).",
    keywords: ["làng xã", "lũy tre", "đình làng", "cây đa", "giếng nước", "hương ước"],
    featuredIds: ["q2-207"],
  },
  {
    number: 11,
    title: "Mục đích xăm mình của người Việt cổ",
    chapterId: "ch2",
    refPages: "Mục 1.2.3.1.2 & 2.1.2 (tr. 16, 34)",
    summary:
      "Thời Hùng Vương, cư dân sống gắn với sông nước nên có tục xăm mình theo hình cá sấu (giao long) để khi xuống nước làm ăn, bơi lội khỏi bị loài thủy quái này làm hại.",
    keywords: ["xăm mình", "cá sấu"],
    featuredIds: ["q2-204"],
  },
  {
    number: 12,
    title: "Biểu tượng của tín ngưỡng phồn thực",
    chapterId: "ch2",
    refPages: "Mục 1.2.3.1.2 & 2.3.1 (tr. 16, 41)",
    summary:
      "Sùng bái sự sinh sôi nảy nở (con người, cây cối, động vật), biểu hiện qua hai dạng: thờ cơ quan sinh dục nam nữ (nõ – nường, Linga – Yoni ở Chămpa) và thờ hành vi tính giao (cách điệu hóa trong tạo hình và lễ hội như cướp cầu, ném còn, giã cối).",
    keywords: ["phồn thực", "Linga", "sinh thực khí", "giao phối"],
    featuredIds: ["q2-205"],
  },
  {
    number: 13,
    title: "Tín ngưỡng thờ Tứ bất tử",
    chapterId: "ch2",
    refPages: "Mục 2.3.1 (tr. 42)",
    summary:
      "Hệ thống 4 vị thần bất tử tiêu biểu trong tâm thức dân gian Việt Nam: Thần Tản Viên (Sơn Tinh – chống thiên tai lũ lụt), Thánh Gióng (chống giặc ngoại xâm), Chử Đồng Tử (tình yêu, hôn nhân, khai phá làm giàu) và Mẫu Liễu Hạnh (đời sống tinh thần, giải phóng cá nhân).",
    keywords: ["Tứ bất tử", "Tản Viên", "Thánh Gióng", "Chử Đồng Tử", "Liễu Hạnh"],
    featuredIds: [],
  },
  {
    number: 14,
    title: "Những học thuyết, tư tưởng của Nho giáo, Phật giáo, Đạo giáo, Thiên chúa giáo, Đạo Hồi",
    chapterId: "ch2",
    refPages: "Mục 2.3.1 & 3.2.6.2 (tr. 42–47, 77)",
    summary:
      "Phật giáo (Tứ diệu đế, Bát chánh đạo, Tam bảo, trung tâm Luy Lâu); Đạo giáo (Thần tiên hạn hẹp vs Phù thủy hòa quyện dân gian); Nho giáo (nhân trị, chính danh, Tứ thư Ngũ kinh, Văn Miếu 1070, độc tôn TK XV); Thiên chúa giáo/Công giáo (1533, Kinh Thánh, bác ái, chữ Quốc ngữ); Đạo Hồi (Chăm Hồi giáo, Nam Bộ).",
    keywords: ["Tứ diệu đế", "Nho giáo", "Đạo giáo", "Gia tô", "Công giáo", "Đạo Hồi"],
    featuredIds: ["q2-208", "q2-209", "q2-200"],
  },
  {
    number: 15,
    title: "Phong tục tang ma, hôn nhân, lễ Tết của người Việt",
    chapterId: "ch2",
    refPages: "Mục 3.3.2 (tr. 47–51)",
    summary:
      "Hôn nhân: việc 'hai họ', kén năng lực sinh sản, lễ vấn danh, nộp cheo (nội/ngoại), nắm đất gói muối → bánh phu thê, mẹ chồng ôm bình vôi. Tang ma: tên hèm, lễ mộc dục, phạm hàm, bát cơm quả trứng đôi đũa. Lễ Tết: Nguyên Đán, Thượng/Trung/Hạ Nguyên, Hàn Thực (3/3), Đoan Ngọ (5/5), ông Táo (23 Chạp).",
    keywords: ["hôn nhân", "tang ma", "lễ Tết", "nộp cheo", "bánh phu thê", "tên hèm", "Đoan Ngọ"],
    featuredIds: ["q2-211", "q2-212", "q2-199"],
  },
  {
    number: 16,
    title: "Loại hình nghệ thuật trong tín ngưỡng thờ cúng cá Ông, thờ Mẫu, thờ Then",
    chapterId: "ch2",
    refPages: "Mục 2.3.1, 2.3.3.3 & 3.2 (tr. 42, 56, 70, 73)",
    summary:
      "Thờ cúng cá Ông (cư dân ven biển Trung – Nam Bộ): hát bả trạo trong lễ hội Cầu ngư; Thờ Mẫu (Tam phủ, Tứ phủ): hát múa chầu văn trong nghi lễ lên đồng (hầu bóng); Thờ Then (người Tày–Nùng Việt Bắc): hát Then kết hợp đàn tính của thầy Then, Tào, Pựt.",
    keywords: ["cá Ông", "chầu văn", "hát Then", "bả trạo", "thờ Mẫu"],
    featuredIds: ["q2-210", "q3-153", "q3-154"],
  },
  {
    number: 17,
    title: "Tiêu chí phân vùng văn hóa và phân vùng văn hóa Việt Nam (6 vùng)",
    chapterId: "ch3",
    refPages: "Mục 3.1.1 – 3.1.2 (tr. 63–65)",
    summary:
      "4 tiêu chí: môi trường tự nhiên & phương thức canh tác; quan hệ lịch sử – cội nguồn; trình độ phát triển KT–XH; giao lưu & ảnh hưởng văn hóa. 6 vùng: Tây Bắc, Việt Bắc, Châu thổ Bắc Bộ, Trung Bộ, Tây Nguyên, Nam Bộ (kèm bảng sáp nhập tỉnh thành tr. 63–64).",
    keywords: ["phân vùng", "6 vùng", "tiêu chí", "sáp nhập"],
    featuredIds: ["q3-151", "q3-158"],
  },
  {
    number: 18,
    title: "Dân tộc đại diện cho sắc thái văn hóa của các vùng Tây Bắc, Việt Bắc, Nam Bộ, Tây Nguyên...",
    chapterId: "ch3",
    refPages: "Mục 3.2.1 – 3.2.6 (tr. 65–78)",
    summary:
      "Tây Bắc: người Thái (chủ thể); Việt Bắc: người Tày – Nùng (chủ thể); Châu thổ Bắc Bộ: người Việt/Kinh; Trung Bộ: người Việt giao lưu trực tiếp với người Chăm; Tây Nguyên: nhóm Môn–Khơme & Mã Lai–Đa Đảo; Nam Bộ: cộng cư hòa hợp Việt – Khơme – Chăm – Hoa...",
    keywords: ["chủ thể", "người Thái", "Tày", "Nùng", "Khơme", "Môn – Khơme"],
    featuredIds: ["q3-152"],
  },
  {
    number: 19,
    title: "Lễ hội đặc trưng ở các vùng văn hóa (đâm trâu, cấp sắc, lồng tồng, cầu ngư...)",
    chapterId: "ch3",
    refPages: "Mục 2.3.2 & 3.2 (tr. 50, 67, 69, 73, 76)",
    summary:
      "Tây Bắc: lễ hội Hoa Ban (tháng 2 ÂL), cấp sắc (người Dao); Việt Bắc: hội Lồng Tồng (xuống đồng); Châu thổ Bắc Bộ: lễ hội nông nghiệp dày đặc (Đền Hùng, Gióng, Chùa Hương...); Trung Bộ: lễ hội Cầu ngư, Katê; Tây Nguyên: lễ hội Đâm trâu (tháng 1–3 DL).",
    keywords: ["đâm trâu", "cấp sắc", "lồng tồng", "cầu ngư", "Hoa Ban"],
    featuredIds: ["q3-153"],
  },
  {
    number: 20,
    title: "Ẩm thực đặc trưng ở các vùng văn hóa",
    chapterId: "ch3",
    refPages: "Mục 3.2.1 – 3.2.6 (tr. 66, 69, 71, 74, 77–78)",
    summary:
      "Tây Bắc: xôi, cá nướng, nộm/nhúng, vị cay-chua-đắng-chát-bùi; Việt Bắc: ngô, lợn quay Lạng Sơn, vịt quay Thất Khê; Bắc Bộ: cơm-rau-cá nước ngọt + thịt mỡ giữ nhiệt; Trung Bộ: hải sản, vị cay (Huế kết hợp núi–biển–đồng); Tây Nguyên: cơm tẻ/nếp muối ớt, rượu cần; Nam Bộ: thủy sản, món giải nhiệt, dừa, canh chua Khơme, cari.",
    keywords: ["ẩm thực", "lợn quay", "vịt quay", "canh chua", "rượu cần", "cay"],
    featuredIds: ["q3-156", "q3-157"],
  },
  {
    number: 21,
    title: "Tín ngưỡng thờ nữ thần ở các vùng văn hóa (Thiên Y A Na, Pô Inư Nagar, Mẹ Hoa...)",
    chapterId: "ch3",
    refPages: "Mục 2.3.1 & 3.2.4.2 (tr. 41–42, 73)",
    summary:
      "Bắt nguồn từ cơ tầng nông nghiệp trọng nữ: Bắc Bộ thờ Tam/Tứ phủ (Mẫu Liễu Hạnh), Tứ pháp (Man Nương); Trung Bộ tiếp biến nữ thần Pô Inư Nagar của người Chăm thành Thánh Mẫu Thiên Y A Na, dung hợp thành Bà Chúa Ngọc (điện Hòn Chén – Huế); Nam Bộ thờ Bà Chúa Xứ (Châu Đốc) và tục thờ Mẹ Hoa bảo trợ sinh nở.",
    keywords: ["Thiên Y A Na", "Pô Inư Nagar", "Mẹ Hoa", "nữ thần", "Bà Chúa Xứ", "Bà Chúa Ngọc"],
    featuredIds: ["q3-154", "q3-155"],
  },
];

export function getQuestionsForExamTopic(topicNumber: number): Question[] {
  const topic = EXAM_TOPICS.find((t) => t.number === topicNumber);
  if (!topic) return [];

  const matched = new Map<string, Question>();

  for (const id of topic.featuredIds) {
    const q = ALL_QUESTIONS.find((item) => item.id === id);
    if (q) matched.set(q.id, q);
  }

  for (const q of ALL_QUESTIONS) {
    if (matched.has(q.id)) continue;
    const text = `${q.question} ${q.explanation} ${q.sourceRef}`.toLowerCase();
    if (topic.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
      matched.set(q.id, q);
    }
  }

  return Array.from(matched.values())
    .sort((a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty])
    .slice(0, 15);
}
