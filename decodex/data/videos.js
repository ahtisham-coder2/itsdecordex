/**
 * DecodeX Videos Dataset
 * Verified published TikTok videos. Keep only real posts with individual video URLs.
 * Latest entries are shown first.
 */
const VIDEOS_DATA = [
  {
    id: "v12",
    title: "Xiaomi 15T Pro vs Xiaomi 17T Pro",
    platform: "tiktok",
    url: "https://tiktok.com/@itsdecordex/video/7719151207616400692",
    thumbnail: "https://images.buffer.com/thumbnail/Dygc8mjmqukpv7Q4kvlDmCIo_tnRgaSpLVyo5GsV3iI?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F6b17ff4974addab2fa06102b%2F6b1feef94393a62a744e97cd",
    category: "Phone Comparison",
    date: "2026-12-14",
    description: "Xiaomi 15T Pro aur Xiaomi 17T Pro ka comparison."
  },
  {
    id: "v11",
    title: "Vivo Y05 vs Infinix Smart 20",
    platform: "tiktok",
    url: "https://tiktok.com/@itsdecordex/video/7718761949374270772",
    thumbnail: "https://images.buffer.com/thumbnail/WCGlGXd-Z9prsVpPHaCGhwAJbEsznKUnnJz80yPrQ-8?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F6b17ff4974addab2fa06102b%2F6b1e8cb9936793d3fd2a14c8",
    category: "Phone Comparison",
    date: "2026-12-13",
    description: "Vivo Y05 aur Infinix Smart 20 ka comparison."
  },

  {
    id: "v1",
    title: "Vivo Y05 vs Infinix Smart 20",
    platform: "tiktok",
    url: "https://tiktok.com/@itsdecordex/video/7718397159510428980",
    thumbnail: "https://images.buffer.com/thumbnail/-WDnjEU0HuqCkDsNCeRuZfZ3LPV2oGkZEYJH5xiswl0?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F6b17ff4974addab2fa06102b%2F6b1d414797a6dc17e9dcb298",
    category: "Phone Comparison",
    date: "2026-12-12",
    description: "Battery, display, protection aur price ka comparison."
  },
  {
    id: "v2",
    title: "Samsung Galaxy A27 5G vs Galaxy A17",
    platform: "tiktok",
    url: "https://tiktok.com/@itsdecordex/video/7718395123763023156",
    thumbnail: "https://images.buffer.com/thumbnail/vCQJwCpDxqYEbHXuq3WrrY8vhWwVZUmjaXJmoAghZ-o?url=https%3A%2F%2Fbuffer-media-uploads.s3.amazonaws.com%2F6b17ff4974addab2fa06102b%2F6b1d3f623e9f476b1afbb407",
    category: "Phone Comparison",
    date: "2026-12-12",
    description: "Samsung ke dono phones ka side-by-side comparison."
  },
  {
    id: "v3",
    title: "Redmi Note 13 Pro vs Infinix Zero 40",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7717661758168550677",
    thumbnail: "https://images.buffer.com/thumbnail/PoSJ4TWgsBo2SoZj2omsGHa3PYCwkhXWgJSE5GlX7y4?url=https%3A%2F%2Ffiles.manuscdn.com%2Fuser_upload_by_module%2Fsession_file%2F310519663620750256%2FDaaYmXKXCEioGyjN.mp4",
    category: "Phone Comparison",
    date: "2026-12-10",
    description: "200MP camera ya 50MP selfie? Dono phones ka comparison."
  },
  {
    id: "v4",
    title: "realme Neo 8 vs Infinix Note 60 Pro",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7717257245578317108",
    thumbnail: "https://images.buffer.com/thumbnail/-T_fYa_rzL6T85g-jl1UkVw-oaWgjR95kixV9KsTYHY?url=https%3A%2F%2Ffiles.manuscdn.com%2Fuser_upload_by_module%2Fsession_file%2F310519663620750256%2FGYifiOEuGveZTFIy.mp4",
    category: "Phone Comparison",
    date: "2026-12-09",
    description: "Performance, battery, charging aur warranty ka comparison."
  },
  {
    id: "v5",
    title: "Infinix Smart 20 vs Itel A300 Plus",
    platform: "tiktok",
    url: "https://tiktok.com/@itsdecordex/video/7716920374218329351",
    thumbnail: "https://images.buffer.com/thumbnail/kWV4UmUfgc4GiqPxTDKo72qXT0C6S8gXqGvifFYRTq0?url=https%3A%2F%2Ffiles.manuscdn.com%2Fuser_upload_by_module%2Fsession_file%2F310519663620750256%2FgDavbpOsAkgEXtiA.mp4",
    category: "Phone Comparison",
    date: "2026-12-08",
    description: "Budget phones: price, protection, battery aur features."
  },
  {
    id: "v6",
    title: "Redmi Note 15 vs Infinix Note 60",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7716565937167535380",
    thumbnail: "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b17ff4974addab2fa06102b/6b18014e5ead0a865d58dd19/6b1801507fca9759db756b59_thumbnail.webp",
    category: "Phone Comparison",
    date: "2026-12-07",
    description: "Display, charging, network aur price ka comparison."
  },
  {
    id: "v7",
    title: "Infinix Note 60 Pro vs Infinix Note 70",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7716162317653708052",
    thumbnail: "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b17ff4974addab2fa06102b/6b18014e5ead0a865d58dd19/6b1801517fca9759db756b8b_thumbnail.webp",
    category: "Phone Comparison",
    date: "2026-12-06",
    description: "Design, performance, camera aur battery comparison."
  },
  {
    id: "v8",
    title: "Redmi Note 13 vs Infinix Note 40",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7716015700699073798",
    thumbnail: "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b17ff4974addab2fa06102b/6b18014e5ead0a865d58dd19/6b1801507fca9759db756b5b_thumbnail.webp",
    category: "Phone Comparison",
    date: "2026-12-06",
    description: "Budget segment mein dono phones ka comparison."
  },
  {
    id: "v9",
    title: "realme Buds T500 Harry Potter Edition Unboxing",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7710154438920441108",
    thumbnail: "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b17ff4974addab2fa06102b/6b18014e5ead0a865d58dd19/6b1801517fca9759db756b95_thumbnail.webp",
    category: "Gadgets & Unboxing",
    date: "2026-11-20",
    description: "Limited-edition realme Buds T500 Harry Potter Edition unboxing."
  },
  {
    id: "v10",
    title: "Aap Ka Phone Aap Ke Baare Mein Kitni Baatein Jaanta Hai?",
    platform: "tiktok",
    url: "https://www.tiktok.com/@itsdecordex/video/7700238593519815956",
    thumbnail: "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b17ff4974addab2fa06102b/6b18014e5ead0a865d58dd19/6b1801517fca9759db756bea_thumbnail.webp",
    category: "Tech Facts & Privacy",
    date: "2026-10-24",
    description: "Phone permissions, location, microphone aur digital privacy."
  }
];

if (typeof window !== 'undefined') {
  window.VIDEOS_DATA = VIDEOS_DATA;
}
