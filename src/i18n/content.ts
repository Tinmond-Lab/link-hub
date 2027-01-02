import type { Locale } from "./locales";

export interface Product {
  slotId: string;
  slug: string | null;
  name: string;
  desc: string;
  img: string;
  imgWidth: number;
  imgHeight: number;
  leadTime: string | null;
  videoUrl: string | null;
}

export interface SalesChannel {
  key: "etsy" | "stl" | "instagram";
  name: string;
  href: string | null;
}

export interface Social {
  key:
    | "youtube"
    | "tiktok"
    | "facebook"
    | "instagram"
    | "shopee"
    | "zalo"
    | "email";
  name: string;
  handle: string;
  href: string;
}

export interface Commission {
  title: string;
  intro: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  includeTitle: string;
  include: string[];
}

export interface Shipping {
  title: string;
  intro: string;
  regionCol: string;
  timeCol: string;
  costCol: string;
  regions: { name: string; days: string | null; cost: string }[];
  dutiesTitle: string;
  dutiesNotice: string;
  returnsTitle: string;
  returnsNotice: string;
}

export interface Service {
  key: "figure" | "diorama" | "custom" | "design3d" | "print3d";
  tier: "primary" | "secondary";
  name: string;
  desc: string;
  /** Starting / minimum price in VND (VI). */
  minVnd: number;
  /** Starting / minimum price in USD (EN). */
  minUsd: number;
  /** Show as minimum order value instead of "from". */
  minOrder?: boolean;
}

export interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "quiet";
  /** Open in a new tab (chat apps and other sites). */
  external?: boolean;
}

export interface ProcessStage {
  num: string;
  title: string;
  tag: string;
  text: string;
  spec: string;
  img: string;
  imgWidth: number;
  imgHeight: number;
  imgAlt: string;
  /** Visual treatment in the sticky frame so studio photos morph across stages. */
  treatment:
    "blueprint" | "wireframe" | "raw" | "paint" | "finish" | "pack" | "ship";
}

export interface Content {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    metaLeft: string;
    metaCenter: string;
    metaRight: string;
    ctas: HeroCta[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    makes: string[];
    values: string;
  };
  commission: Commission;
  services: Service[];
  shipping: Shipping;
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    ogAlternate: string;
  };
  ui: Record<string, string>;
  socials: Social[];
  products: Product[];
  journeySteps: string[];
  processStages: ProcessStage[];
  faq: { q: string; a: string; link?: { path: string; label: string } }[];
}

/** Link to the newest video. Paste a new YouTube link here (Shorts, watch or youtu.be) to update the home page card. */
export const LATEST_VIDEO_URL = "https://www.youtube.com/shorts/XvO6u8sVaPc";

/** Extracts the 11-character video id from a YouTube Shorts, watch or youtu.be link. */
export function youtubeId(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:shorts\/|watch\?(?:[^#]*&)?v=)|youtu\.be\/)([\w-]{11})/,
  );
  return m ? m[1] : null;
}

const latestVideoId = youtubeId(LATEST_VIDEO_URL);
export const latestVideo: { href: string; img: string | null } = {
  img: latestVideoId
    ? `https://i.ytimg.com/vi/${latestVideoId}/maxresdefault.jpg`
    : null,
  href: LATEST_VIDEO_URL,
};

/** Maker portrait path; stays null until a verified photo is supplied. */
export const MAKER_PHOTO: string | null = null;

/**
 * Where visitors start a chat. Messenger opens the Facebook page's inbox (the page must allow
 * messages); Zalo opens the studio's number. Used by the hero, the commission band and the
 * commission and product pages.
 */
export const MESSENGER_URL = "https://m.me/timondlab";
export const ZALO_URL = "https://zalo.me/84856694766";
export const EMAIL_ADDRESS = "timondlab@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL_ADDRESS}`;

/** Set to the studio's Instagram profile URL to show it on the English page. */
// TODO: bổ sung link Instagram Reels nếu có
export const INSTAGRAM_URL: string | null = null;

/**
 * Optional sales channels. Leave `href` as `null` to keep hidden from UI and links.
 */
export const salesChannels: SalesChannel[] = [
  {
    key: "etsy",
    name: "Etsy Shop",
    // TODO: bổ sung link Etsy nếu có
    href: null,
  },
  {
    key: "stl",
    name: "Cults3D / MyMiniFactory (STL Files)",
    // TODO: bổ sung link Cults3D / MyMiniFactory (STL Files) nếu có
    href: null,
  },
  {
    key: "instagram",
    name: "Instagram Reels",
    href: INSTAGRAM_URL,
  },
];

export const activeSalesChannels: (SalesChannel & { href: string })[] =
  salesChannels.filter((ch): ch is SalesChannel & { href: string } =>
    Boolean(ch.href),
  );

const socials: Social[] = [
  {
    key: "youtube",
    name: "YouTube",
    handle: "@timondlab",
    href: "https://youtube.com/@timondlab",
  },
  {
    key: "tiktok",
    name: "TikTok",
    handle: "@timondlab",
    href: "https://tiktok.com/@timondlab",
  },
  {
    key: "facebook",
    name: "Facebook",
    handle: "@timondlab",
    href: "https://facebook.com/timondlab",
  },
  {
    key: "shopee",
    name: "Shopee",
    handle: "@timondlab",
    href: "https://shopee.vn/timondlab",
  },
  {
    key: "zalo",
    name: "Zalo",
    handle: "0856694766",
    href: ZALO_URL,
  },
  {
    key: "email",
    name: "Email",
    handle: EMAIL_ADDRESS,
    href: EMAIL_URL,
  },
];

const bySocialKey = (key: Social["key"]): Social =>
  socials.find((s) => s.key === key)!;

/** Vietnamese visitors keep every channel; English visitors get channels that work outside Vietnam, Email first. */
const socialsFor = (locale: Locale): Social[] =>
  locale === "vi"
    ? socials
    : [
        bySocialKey("email"),
        bySocialKey("youtube"),
        bySocialKey("tiktok"),
        bySocialKey("facebook"),
        ...(INSTAGRAM_URL
          ? [
              {
                key: "instagram" as const,
                name: "Instagram",
                handle: "@timondlab",
                href: INSTAGRAM_URL,
              },
            ]
          : []),
      ];

/**
 * Owner-editable facts per product slug. Set a per-language `leadTime`
 * (e.g. { vi: "3–4 tuần", en: "3–4 weeks" }) to show it on the product page;
 * `null` renders "Quoted per order" / "Báo theo từng đơn".
 */
export const productFacts: Record<
  string,
  {
    leadTime: Record<Locale, string> | null;
  }
> = {
  "opi-miniature": { leadTime: null },
  "nghinh-phong-gold": { leadTime: null },
  "ocean-tuna-164": { leadTime: null },
  "tuong-phat-nhu-lai-gold": { leadTime: null },
};

const productBase = [
  {
    slotId: "prod-opi",
    slug: "opi-miniature",
    name: {
      vi: "Chai sơn O.P.I Miniature",
      en: "O.P.I Miniature Bottle",
    },
    img: "/products/prod-opi.webp",
    imgWidth: 1000,
    imgHeight: 1778,
    videoUrl: "https://www.tiktok.com/@timondlab/video/7714268066489666824",
  },
  {
    slotId: "prod-thap-gold",
    slug: "nghinh-phong-gold",
    name: {
      vi: "Tháp Nghinh Phong 1:64 Gold",
      en: "Nghinh Phong Tower 1:64 Gold",
    },
    img: "/products/prod-thap-gold.webp",
    imgWidth: 955,
    imgHeight: 1274,
    videoUrl: "https://www.tiktok.com/@timondlab/video/7663555820482727176",
  },
  {
    slotId: "prod-tuna",
    slug: "ocean-tuna-164",
    name: {
      vi: "Figure Cá Ngừ Đại Dương 1:64",
      en: "1:64 Ocean Tuna Figure",
    },
    img: "/products/prod-tuna.webp",
    imgWidth: 955,
    imgHeight: 1274,
    videoUrl: "https://www.tiktok.com/@timondlab/video/7677029400050683154",
  },
  {
    slotId: "prod-buddha-gold",
    slug: "tuong-phat-nhu-lai-gold",
    name: {
      vi: "Tượng Phật Như Lai Gold",
      en: "Gold-Painted Tathagata Buddha",
    },
    img: "/products/prod-buddha-gold.webp",
    imgWidth: 1000,
    imgHeight: 750,
    videoUrl: null,
  },
];

const productDesc: Record<Locale, string[]> = {
  vi: [
    "Mô hình chai sơn móng tay O.P.I thu nhỏ chỉ cao khoảng 2 cm, in 3D resin tái hiện chi tiết dáng chai, nắp đen, màu sắc và logo.",
    "Mô hình Tháp Nghinh Phong tỷ lệ 1:64 sơn thủ công lớp phủ vàng ánh kim nổi bật, tái hiện biểu tượng Tuy Hòa.",
    "Figure cá ngừ đại dương tỷ lệ 1:64 sơn tay chi tiết ánh bạc, vây vàng và lưng xanh, phối cảnh diorama thu nhỏ.",
    "Mô hình Tượng Phật Như Lai hoàn thiện tô màu vàng ánh kim thủ công, tạo điểm nhấn trang trọng và tinh tế.",
  ],
  en: [
    "A ~2 cm miniature O.P.I nail lacquer bottle, resin 3D-printed with faithful bottle shape, black cap, colors, and logo details.",
    "A 1:64 scale miniature of Tuy Hoa's landmark Nghinh Phong Tower, hand-painted in a metallic gold finish.",
    "Hand-painted 1:64 scale ocean tuna figures with silver sheen, yellow fins, and blue backs, staged in a miniature diorama.",
    "A Tathagata Buddha miniature finished with hand-painted metallic gold detailing for a refined, dignified look.",
  ],
};

const products = (locale: Locale): Product[] =>
  productBase.map((p, i) => ({
    slotId: p.slotId,
    slug: p.slug,
    name: p.name[locale],
    desc: productDesc[locale][i],
    img: p.img,
    imgWidth: p.imgWidth,
    imgHeight: p.imgHeight,
    leadTime: (p.slug && productFacts[p.slug].leadTime?.[locale]) || null,
    videoUrl: p.videoUrl,
  }));

const vi: Content = {
  hero: {
    eyebrow: "Mô hình thủ công",
    title: "Từ Ý Tưởng Thành Hiện Thực",
    subtitle:
      "Diorama, mô hình kiến trúc và figure resin sơn tay. Nhận đặt làm theo yêu cầu, giao hàng quốc tế.",
    imageAlt: "Mô hình kiến trúc Tháp Nghinh Phong trên nền tối",
    metaLeft: "THỦ CÔNG TẠI VIỆT NAM",
    metaCenter: "TỪ 650.000 VND · GIAO TOÀN CẦU",
    metaRight: "EST 2024 • PHÚ YÊN",
    ctas: [
      {
        label: "Nhắn tin Facebook",
        href: MESSENGER_URL,
        variant: "primary",
        external: true,
      },
      {
        label: "Nhắn tin Zalo",
        href: ZALO_URL,
        variant: "secondary",
        external: true,
      },
      { label: "Xem tác phẩm", href: "#works", variant: "quiet" },
    ],
  },
  about: {
    eyebrow: "Giới thiệu",
    title: "Studio nhỏ cho nghệ thuật mô hình",
    body: "Timond Lab kết hợp công nghệ và thủ công: mỗi tác phẩm đi từ ý tưởng đến mô hình 3D, in, đổ resin, sơn tay và đóng gói cẩn thận.",
    makes: ["Mô hình theo yêu cầu", "Sơn figure", "Thiết kế diorama"],
    values:
      "Chất lượng hàng đầu · Thủ công tỉ mỉ · Chú trọng chi tiết · Học hỏi không ngừng",
  },
  services: [
    {
      key: "figure",
      tier: "primary",
      name: "Figure resin sơn tay",
      desc: "Tượng/nhân vật in resin độ chi tiết cao, sơn tay thủ công, phát hành theo đợt hoặc làm theo mẫu",
      minVnd: 650000,
      minUsd: 45,
    },
    {
      key: "diorama",
      tier: "primary",
      name: "Diorama để bàn & Kiến trúc",
      desc: "Bối cảnh thu nhỏ kể chuyện hoặc tái hiện công trình kiến trúc (như Tháp Nghinh Phong), tùy chọn đèn LED & hộp bảo vệ",
      minVnd: 1500000,
      minUsd: 95,
    },
    {
      key: "custom",
      tier: "primary",
      name: "Đặt làm độc bản (Custom)",
      desc: "Thiết kế mới hoàn toàn từ ý tưởng/ảnh tham khảo: dựng 3D → duyệt mẫu → in/đổ resin → sơn tay → gửi ảnh tiến độ",
      minVnd: 2500000,
      minUsd: 150,
    },
    {
      key: "design3d",
      tier: "secondary",
      name: "Thiết kế file in 3D",
      desc: "Dựng mô hình 3D từ ý tưởng hoặc ảnh tham khảo, xuất file sẵn sàng để in",
      minVnd: 300000,
      minUsd: 20,
    },
    {
      key: "print3d",
      tier: "secondary",
      name: "In 3D theo file",
      desc: "In 3D resin/FDM theo file khách cung cấp (áp dụng giá trị đơn tối thiểu)",
      minVnd: 200000,
      minUsd: 15,
      minOrder: true,
    },
  ],
  shipping: {
    title: "Vận chuyển & thuế",
    intro:
      "Timond Lab gửi hàng quốc tế cho một số sản phẩm và đơn custom. Phí và thời gian được báo theo từng đơn, tuỳ quốc gia nhận hàng.",
    regionCol: "Khu vực",
    timeCol: "Thời gian",
    costCol: "Phí vận chuyển",
    regions: [
      { name: "Bắc Mỹ", days: null, cost: "Báo theo từng đơn" },
      { name: "Châu Âu", days: null, cost: "Báo theo từng đơn" },
      {
        name: "Châu Á - Thái Bình Dương",
        days: null,
        cost: "Báo theo từng đơn",
      },
      { name: "Khu vực khác", days: null, cost: "Báo theo từng đơn" },
    ],
    dutiesTitle: "Thuế & hải quan",
    dutiesNotice:
      "Thuế nhập khẩu, VAT và phí hải quan do nước nhận hàng thu và chưa nằm trong giá sản phẩm. Người mua chịu các khoản này khi nhận hàng.",
    returnsTitle: "Hàng hư hỏng khi vận chuyển",
    returnsNotice:
      "Nếu tác phẩm đến nơi bị hư hỏng, hãy gửi email kèm ảnh để chúng tôi cùng xử lý. Việc đổi trả được thống nhất theo từng trường hợp.",
  },
  commission: {
    title: "Đặt làm theo yêu cầu",
    intro:
      "Hãy kể ý tưởng của bạn — một figure, một diorama, một khung cảnh — Timond Lab sẽ biến nó thành tác phẩm sơn tay và gửi đi khắp nơi.",
    stepsTitle: "Quy trình",
    steps: [
      {
        title: "Gửi ý tưởng",
        text: "Gửi hình tham khảo, kích thước mong muốn và thời hạn của bạn.",
      },
      {
        title: "Nhận báo giá",
        text: "Chúng tôi phản hồi giá, thời gian làm và phí vận chuyển đến nơi bạn ở.",
      },
      {
        title: "Duyệt bản 3D",
        text: "Bạn duyệt mô hình 3D trước khi bắt đầu in.",
      },
      { title: "In 3D & đổ resin", text: "Tác phẩm được in 3D và đổ resin." },
      {
        title: "Sơn tay",
        text: "Sơn thủ công, kèm ảnh tiến độ trong quá trình làm.",
      },
      {
        title: "Đóng gói & gửi",
        text: "Đóng gói cẩn thận và gửi kèm mã theo dõi.",
      },
    ],
    includeTitle: "Hãy gửi kèm",
    include: [
      "Hình hoặc đường dẫn tham khảo",
      "Kích thước / tỉ lệ mong muốn",
      "Ngân sách dự kiến",
      "Thời hạn (nếu có)",
      "Quốc gia nhận hàng",
    ],
  },
  meta: {
    title: "Timond Lab · Mô hình thủ công & diorama từ Việt Nam",
    description:
      "Mô hình thu nhỏ, diorama và figure resin sơn tay, làm thủ công tại Việt Nam. Nhận đặt làm theo yêu cầu, giao hàng quốc tế.",
    ogLocale: "vi_VN",
    ogAlternate: "en_US",
  },
  ui: {
    linksTitle: "Timond Lab · Liên kết",
    linksLead: "Mô hình thủ công từ Việt Nam",
    visitStudio: "Ghé thăm studio",
    langLabel: "EN",
    langAria: "EN – English",
    viewDetails: "Xem chi tiết",
    worksEyebrow: "Bộ sưu tập",
    worksTitle: "Tác phẩm chọn lọc",
    workPhotoAlt: "Ảnh tác phẩm {name}",
    comingSoonAlt: "Một figure phủ dưới lớp vải mỏng, tác phẩm tiếp theo",
    processEyebrow: "Quy trình",
    processTitle: "Từ ý tưởng đến tay bạn",
    videoEyebrow: "Build in Public",
    videoTitle: "Video mới nhất",
    videoWatch: "Xem trên YouTube",
    videoAlt: "Ảnh bìa video mới nhất của Timond Lab",
    commissionEyebrow: "Đặt làm",
    shipsWorldwide: "Giao hàng quốc tế",
    seeShipping: "Xem vận chuyển & thuế",
    faqEyebrow: "Hỏi đáp",
    makerPhotoAlt: "Chân dung người làm ra các tác phẩm Timond Lab",
    faqTitle: "Câu hỏi thường gặp",
    servicesTitle: "Dịch vụ & bảng giá",
    servicesLead:
      "Giá tham khảo bằng VND. Giá cuối cùng phụ thuộc kích thước và độ phức tạp, sẽ được báo trước khi bắt đầu.",
    servicesSecondaryTitle: "Hỗ trợ 3D",
    priceFrom: "Từ",
    minOrderPrefix: "Đơn tối thiểu từ",
    leadTimeLabel: "Thời gian thực hiện",
    quotedPerOrder: "Báo theo từng đơn",
    watchOnTikTok: "Xem video trên TikTok",
    contactFacebook: "Nhắn tin Facebook",
    contactZalo: "Nhắn tin Zalo",
    contactEmail: "Gửi Email",
    quickOrderGuide:
      "Để nhận báo giá trong 24h, gửi kèm 3 thông tin: (1) Ảnh tham khảo/ý tưởng, (2) Kích thước mong muốn, (3) Thời gian cần nhận.",
    contactProductHint: "Nhắn tên tác phẩm bạn quan tâm và nước nhận hàng.",
    shippingLink: "Vận chuyển & thuế nhập khẩu",
    commissionLink: "Đặt làm theo yêu cầu",
    navWorks: "Tác phẩm",
    navProcess: "Quy trình",
    navCommission: "Bảng giá",
    navAbout: "Giới thiệu",
    menu: "Menu",
    navMain: "Điều hướng chính",
    skipToContent: "Bỏ qua đến nội dung",
    footerTagline: "Build Ideas Into Reality",
    linksPage: "Tất cả liên kết",
    ticketLabel: "Đặt làm ngay",
    ticketAction: "NHẬN BÁO GIÁ",
    processLead:
      "Mỗi mô hình tại Timond Lab đi qua 7 công đoạn thủ công khép kín — từ bản phác thảo đầu tiên đến khi mở hộp an toàn trên tay bạn.",
    stageLabel: "STAGE",
    stageFinalCta: "Xem bảng giá & đặt làm",
    discoverLabel: "Khám phá",
  },
  socials: socialsFor("vi"),
  products: products("vi"),
  journeySteps: [
    "Ý tưởng & Phác thảo",
    "Tạo model 3D",
    "In & Xử lý mẫu",
    "Sơn mẫu thủ công",
    "Hoàn thiện & Ánh sáng",
    "Đóng gói chống sốc",
    "Vận chuyển toàn cầu",
  ],
  // TODO: thay bằng bộ 7 ảnh cùng góc chụp của 1 mô hình qua từng giai đoạn khi có ảnh studio riêng
  processStages: [
    {
      num: "01",
      title: "Ý tưởng & Phác thảo",
      tag: "CONCEPT · BRIEF",
      text: "Tiếp nhận ảnh tham khảo, kích thước, không gian trưng bày và câu chuyện bạn muốn kể để chốt tỷ lệ, bố cục tổng thể.",
      spec: "ẢNH THAM KHẢO · TỶ LỆ · BỐ CỤC",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt: "Bản phác thảo tỷ lệ mô hình kiến trúc Tháp Nghinh Phong",
      treatment: "blueprint",
    },
    {
      num: "02",
      title: "Tạo model 3D",
      tag: "CAD · 3D MESH",
      text: "Dựng khối kiến trúc hoặc nhân vật, chia khớp in thông minh và gửi bản render nhiều góc để bạn duyệt trước khi bắt đầu in.",
      spec: "DỰNG KHỐI 3D · CHIA KHỚP · DUYỆT RENDER",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt: "Bản dựng mô hình 3D tỷ lệ chi tiết trước khi in",
      treatment: "wireframe",
    },
    {
      num: "03",
      title: "In & Xử lý mẫu",
      tag: "RESIN 8K · PREP",
      text: "In resin độ phân giải cao, cắt support tỉ mỉ, chà nhám mịn bề mặt, trám khe và lắp thử khớp để đảm bảo độ khít tuyệt đối.",
      spec: "IN RESIN 8K · CẮT SUPPORT · CHÀ NHÁM",
      img: "/build-in-public/bip-1.webp",
      imgWidth: 1200,
      imgHeight: 675,
      imgAlt: "Công đoạn in 3D và xử lý bề mặt mẫu resin tại Timond Lab",
      treatment: "raw",
    },
    {
      num: "04",
      title: "Sơn mẫu thủ công",
      tag: "AIRBRUSH · BRUSH",
      text: "Sơn lót, phủ màu nền bằng airbrush, lên khối sáng tối, vẽ chi tiết nhỏ và tạo hiệu ứng cũ (weathering) hoàn toàn bằng tay.",
      spec: "SƠN LÓT · AIRBRUSH · WEATHERING",
      img: "/build-in-public/bip-2.webp",
      imgWidth: 1200,
      imgHeight: 675,
      imgAlt: "Công đoạn sơn mẫu thủ công và lên màu chi tiết tại Timond Lab",
      treatment: "paint",
    },
    {
      num: "05",
      title: "Hoàn thiện & Ánh sáng",
      tag: "LED · STUDIO QC",
      text: "Phủ lớp bảo vệ (matte/gloss), đi dây đèn LED cho diorama, hoàn thiện tiểu cảnh đế trưng bày và kiểm tra dưới ánh sáng studio.",
      spec: "PHỦ BẢO VỆ · ĐÈN LED · TIỂU CẢNH",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt: "Mô hình Tháp Nghinh Phong hoàn thiện với ánh sáng studio",
      treatment: "finish",
    },
    {
      num: "06",
      title: "Đóng gói chống sốc",
      tag: "CUSTOM FOAM · QC",
      text: "Cắt mút xốp định hình ôm sát từng chi tiết dễ vỡ, đóng hộp bảo vệ nhiều lớp và chụp ảnh kiểm tra gửi bạn trước khi niêm phong.",
      spec: "MÚT ĐỊNH HÌNH · HỘP NHIỀU LỚP · ẢNH QC",
      // TODO: thay bằng ảnh đóng gói mút xốp chống sốc thực tế của studio
      img: "/products/prod-diorama.webp",
      imgWidth: 1000,
      imgHeight: 750,
      imgAlt: "Kiểm tra diorama hoàn thiện trước khi đóng gói chống sốc",
      treatment: "pack",
    },
    {
      num: "07",
      title: "Vận chuyển toàn cầu",
      tag: "TRACKED · GLOBAL",
      text: "Giao hàng nội địa và quốc tế có mã theo dõi (tracking) đầy đủ, kèm tư vấn đóng bảo hiểm cho các tác phẩm giá trị cao.",
      spec: "MÃ THEO DÕI · NỘI ĐỊA & QUỐC TẾ",
      // TODO: thay bằng ảnh hộp giao hàng / unboxing quốc tế thực tế
      img: "/products/prod-figure.webp",
      imgWidth: 1000,
      imgHeight: 800,
      imgAlt: "Tác phẩm figure resin sơn tay sẵn sàng giao hàng toàn cầu",
      treatment: "ship",
    },
  ],
  faq: [
    {
      q: "Bạn sử dụng chất liệu gì?",
      a: "Chủ yếu là nhựa resin cao cấp, nhựa in 3D và sơn chuyên dụng cho mô hình, được lựa chọn kỹ để đảm bảo độ bền và chi tiết.",
    },
    {
      q: "Sản phẩm được làm như thế nào?",
      a: "Mỗi sản phẩm trải qua quy trình: lên ý tưởng, dựng mô hình 3D, in 3D, đổ resin, sơn tay và đóng gói thủ công.",
    },
    {
      q: "Tôi có thể đặt làm theo yêu cầu không?",
      a: "Có. Timond Lab nhận thực hiện các dự án custom theo ý tưởng riêng của bạn, từ figure đến diorama.",
      link: { path: "/commission/", label: "Gửi yêu cầu đặt làm" },
    },
    {
      q: "Có giao hàng quốc tế không?",
      a: "Có, Timond Lab hỗ trợ giao hàng quốc tế cho một số sản phẩm và đơn custom.",
      link: { path: "/shipping/", label: "Xem vận chuyển & thuế" },
    },
  ],
};

const en: Content = {
  hero: {
    eyebrow: "Handmade miniatures",
    title: "Build Ideas Into Reality",
    subtitle:
      "Dioramas, architectural miniatures and hand-painted resin figures. Custom commissions welcome, shipped worldwide.",
    imageAlt: "Tháp Nghinh Phong architectural miniature on a dark background",
    metaLeft: "HANDCRAFTED IN VIETNAM",
    metaCenter: "FROM $45 USD · WORLDWIDE SHIPPING",
    metaRight: "EST 2024 • PHÚ YÊN",
    ctas: [
      {
        label: "Message on Facebook",
        href: MESSENGER_URL,
        variant: "primary",
        external: true,
      },
      {
        label: "Send an Email",
        href: EMAIL_URL,
        variant: "secondary",
      },
      { label: "View works", href: "#works", variant: "quiet" },
    ],
  },
  about: {
    eyebrow: "About",
    title: "A small studio for miniature art",
    body: "Timond Lab blends technology and craftsmanship: every piece goes from idea to 3D model, print, resin, hand painting and careful packaging.",
    makes: ["Custom miniatures", "Figure painting", "Diorama design"],
    values:
      "Quality first · Handcrafted · Attention to detail · Always learning",
  },
  services: [
    {
      key: "figure",
      tier: "primary",
      name: "Hand-Painted Resin Figure",
      desc: "High-detail resin figure painted by hand, released in limited batches or made to order",
      minVnd: 650000,
      minUsd: 45,
    },
    {
      key: "diorama",
      tier: "primary",
      name: "Desktop & Architectural Diorama",
      desc: "Storytelling miniature scene or architectural landmark (such as Tháp Nghinh Phong), with optional LED lighting & display case",
      minVnd: 1500000,
      minUsd: 95,
    },
    {
      key: "custom",
      tier: "primary",
      name: "Full Custom Commission",
      desc: "One-of-a-kind piece from your idea or reference photos: 3D modeling → approval → resin printing → hand painting with progress photos",
      minVnd: 2500000,
      minUsd: 150,
    },
    {
      key: "design3d",
      tier: "secondary",
      name: "3D Print File Design",
      desc: "Custom 3D modeling from your idea or references, delivered as print-ready STL",
      minVnd: 300000,
      minUsd: 20,
    },
    {
      key: "print3d",
      tier: "secondary",
      name: "3D Printing Service",
      desc: "Resin/FDM 3D printing from your provided file (minimum order applies)",
      minVnd: 200000,
      minUsd: 15,
      minOrder: true,
    },
  ],
  shipping: {
    title: "Shipping & duties",
    intro:
      "Timond Lab ships internationally for select products and custom orders. Cost and delivery time are quoted per order, depending on your country.",
    regionCol: "Region",
    timeCol: "Delivery time",
    costCol: "Shipping cost",
    regions: [
      { name: "North America", days: null, cost: "Quoted per order" },
      { name: "Europe", days: null, cost: "Quoted per order" },
      { name: "Asia-Pacific", days: null, cost: "Quoted per order" },
      { name: "Rest of world", days: null, cost: "Quoted per order" },
    ],
    dutiesTitle: "Duties & taxes",
    dutiesNotice:
      "Import duties, VAT and customs fees are charged by your country and are not included in the product price. They are the buyer's responsibility and are collected on delivery.",
    returnsTitle: "Damaged in transit",
    returnsNotice:
      "If your piece arrives damaged, email us photos and we'll sort it out together. Return arrangements are agreed case by case.",
  },
  commission: {
    title: "Custom commissions",
    intro:
      "Tell us your idea — a figure, a diorama, a scene — and we'll turn it into a hand-painted piece, shipped worldwide.",
    stepsTitle: "How it works",
    steps: [
      {
        title: "Share your idea",
        text: "Send reference images, the size you have in mind and your deadline.",
      },
      {
        title: "Get a quote",
        text: "We reply with a price, a timeline and the shipping cost to your country.",
      },
      {
        title: "Approve the 3D design",
        text: "You approve the 3D model before anything is printed.",
      },
      {
        title: "Print & cast",
        text: "The piece is 3D-printed and cast in resin.",
      },
      {
        title: "Hand-paint",
        text: "Painted by hand, with progress photos along the way.",
      },
      {
        title: "Pack & ship",
        text: "Carefully packed and shipped with tracking.",
      },
    ],
    includeTitle: "Please include",
    include: [
      "Reference images or links",
      "Approximate size / scale",
      "Budget range",
      "Deadline (if any)",
      "Country to ship to",
    ],
  },
  meta: {
    title: "Timond Lab · Handmade miniatures & dioramas from Vietnam",
    description:
      "Handmade miniatures, dioramas and hand-painted resin figures from Vietnam. Custom commissions welcome, worldwide shipping available.",
    ogLocale: "en_US",
    ogAlternate: "vi_VN",
  },
  ui: {
    linksTitle: "Timond Lab · Links",
    linksLead: "Handmade miniatures from Vietnam",
    visitStudio: "Visit the studio",
    langLabel: "VI",
    langAria: "VI – Tiếng Việt",
    viewDetails: "View details",
    worksEyebrow: "Collection",
    worksTitle: "Selected works",
    workPhotoAlt: "Photo of {name}",
    comingSoonAlt: "A figure veiled under a thin cloth, the next piece",
    processEyebrow: "Process",
    processTitle: "From idea to your door",
    videoEyebrow: "Build in public",
    videoTitle: "Latest video",
    videoWatch: "Watch on YouTube",
    videoAlt: "Thumbnail of the latest Timond Lab video",
    commissionEyebrow: "Commissions",
    shipsWorldwide: "Worldwide shipping",
    seeShipping: "See shipping & duties",
    faqEyebrow: "Questions",
    makerPhotoAlt: "Portrait of the maker behind Timond Lab",
    faqTitle: "Frequently asked questions",
    servicesTitle: "Services & pricing",
    servicesLead:
      "Indicative prices in USD. The final price depends on size and complexity and is quoted before work starts.",
    servicesSecondaryTitle: "3D Support",
    // TODO: bổ sung link Etsy nếu có
    internationalPaymentNote:
      "Prices exclude international shipping. Worldwide tracked shipping quoted per order. International payment supported via PayPal.",
    priceFrom: "From",
    minOrderPrefix: "Min. order",
    leadTimeLabel: "Lead time",
    quotedPerOrder: "Quoted per order",
    watchOnTikTok: "Watch video on TikTok",
    contactFacebook: "Message on Facebook",
    contactZalo: "Message on Zalo",
    contactEmail: "Send an Email",
    quickOrderGuide:
      "To get a quote within 24h, send 3 details: (1) Reference photo or idea, (2) Desired size, (3) Target delivery date.",
    contactProductHint: "Tell us which piece you like and where to ship it.",
    shippingLink: "Shipping & import duties",
    commissionLink: "Request a commission",
    navWorks: "Works",
    navProcess: "Process",
    navCommission: "Pricing",
    navAbout: "About",
    menu: "Menu",
    navMain: "Main navigation",
    skipToContent: "Skip to content",
    footerTagline: "Build Ideas Into Reality",
    linksPage: "All links",
    ticketLabel: "Commission",
    ticketAction: "GET A QUOTE",
    processLead:
      "Every Timond Lab piece moves through 7 hands-on studio stages — from initial concept brief to safe arrival at your door.",
    stageLabel: "STAGE",
    stageFinalCta: "View pricing & commission",
    discoverLabel: "Discover",
  },
  socials: socialsFor("en"),
  products: products("en"),
  journeySteps: [
    "Idea & Concept",
    "3D Modeling",
    "Printing & Prep",
    "Hand Painting",
    "Finishing & Details",
    "Protective Packaging",
    "Worldwide Shipping",
  ],
  // TODO: replace with 7 same-angle studio photos of one single model across all stages when available
  processStages: [
    {
      num: "01",
      title: "Idea & Concept",
      tag: "CONCEPT · BRIEF",
      text: "We review your reference photos, target dimensions, display space and story to lock in scale and overall composition.",
      spec: "REFERENCES · SCALE · COMPOSITION",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt:
        "Architectural concept layout for the Tháp Nghinh Phong miniature",
      treatment: "blueprint",
    },
    {
      num: "02",
      title: "3D Modeling",
      tag: "CAD · 3D MESH",
      text: "We build the architecture or character geometry, key parts cleanly for printing and share renders for your approval before printing.",
      spec: "3D BLOCKOUT · KEYING · RENDER APPROVAL",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt: "Detailed 3D model layout prepared for high-resolution printing",
      treatment: "wireframe",
    },
    {
      num: "03",
      title: "Printing & Prep",
      tag: "RESIN 8K · PREP",
      text: "High-resolution resin printing followed by careful support removal, sanding, seam filling and dry-fitting every part.",
      spec: "8K RESIN · SUPPORT REMOVAL · SANDING",
      img: "/build-in-public/bip-1.webp",
      imgWidth: 1200,
      imgHeight: 675,
      imgAlt: "3D printing and manual resin surface preparation at Timond Lab",
      treatment: "raw",
    },
    {
      num: "04",
      title: "Hand Painting",
      tag: "AIRBRUSH · BRUSH",
      text: "Priming, airbrushed base tones, directional shading, fine brushwork and realistic hand-applied weathering.",
      spec: "PRIMER · AIRBRUSH · HAND WEATHERING",
      img: "/build-in-public/bip-2.webp",
      imgWidth: 1200,
      imgHeight: 675,
      imgAlt: "Hand painting and fine brushwork stage at Timond Lab",
      treatment: "paint",
    },
    {
      num: "05",
      title: "Finishing & Details",
      tag: "LED · STUDIO QC",
      text: "Matte or gloss protective topcoats, diorama LED wiring, display base detailing and final inspection under studio lighting.",
      spec: "TOPCOAT · LED WIRING · BASE DETAIL",
      img: "/products/prod-thap.webp",
      imgWidth: 1000,
      imgHeight: 1000,
      imgAlt: "Finished Tháp Nghinh Phong diorama under studio lighting",
      treatment: "finish",
    },
    {
      num: "06",
      title: "Protective Packaging",
      tag: "CUSTOM FOAM · QC",
      text: "Custom-cut protective foam fitted around delicate details, multi-layer boxing and pre-seal inspection photos sent to you.",
      spec: "DIE-CUT FOAM · MULTI-LAYER BOX · QC PHOTO",
      // TODO: replace with dedicated studio protective foam packaging photo
      img: "/products/prod-diorama.webp",
      imgWidth: 1000,
      imgHeight: 750,
      imgAlt: "Finished diorama inspected before protective foam packaging",
      treatment: "pack",
    },
    {
      num: "07",
      title: "Worldwide Shipping",
      tag: "TRACKED · GLOBAL",
      text: "Domestic and international delivery with full tracking, plus transit insurance advice for high-value custom pieces.",
      spec: "FULL TRACKING · DOMESTIC & WORLDWIDE",
      // TODO: replace with dedicated international shipping / unboxing photo
      img: "/products/prod-figure.webp",
      imgWidth: 1000,
      imgHeight: 800,
      imgAlt: "Hand-painted resin figure ready for tracked worldwide delivery",
      treatment: "ship",
    },
  ],
  faq: [
    {
      q: "What materials do you use?",
      a: "Mainly premium resin, 3D-printed filament/resin, and dedicated miniature paints, chosen for durability and fine detail.",
    },
    {
      q: "How are products made?",
      a: "Each piece goes through: idea, 3D modeling, 3D printing, resin casting, hand painting and packaging.",
    },
    {
      q: "Can I order custom work?",
      a: "Yes — Timond Lab takes on custom projects, from figures to full dioramas, built around your idea.",
      link: { path: "/commission/", label: "Request a commission" },
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, international shipping is available for select products and custom orders.",
      link: { path: "/shipping/", label: "See shipping & duties" },
    },
  ],
};

const content: Record<Locale, Content> = { vi, en };

export function processChapters(locale: Locale): ProcessStage[] {
  return content[locale].processStages;
}

/**
 * Formatted starting / minimum price built from the numbers so HTML, markdown and JSON-LD agree.
 * VI renders VND ("Từ 650.000 VND" / "Đơn tối thiểu từ 200.000 VND").
 * EN renders USD ("From $45 USD" / "Min. order $15 USD").
 */
export function servicePrice(locale: Locale, s: Service): string {
  const ui = content[locale].ui;
  if (locale === "vi") {
    const formatted = new Intl.NumberFormat("vi-VN").format(s.minVnd);
    const prefix = s.minOrder ? ui.minOrderPrefix : ui.priceFrom;
    return `${prefix} ${formatted} VND`;
  }
  const formatted = new Intl.NumberFormat("en-US").format(s.minUsd);
  const prefix = s.minOrder ? ui.minOrderPrefix : ui.priceFrom;
  return `${prefix} $${formatted} USD`;
}

export function getContent(locale: Locale): Content {
  return content[locale];
}
