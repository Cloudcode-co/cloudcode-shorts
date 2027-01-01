import type { Tok, ViewSpec } from "./views";

export type Backdrop = { src: string; dur: number; pos?: string; from?: number; dim?: number };
export type Shot = { w: number; v: ViewSpec; bg?: Backdrop };
export type SceneId = "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7" | "s8" | "s9" | "s10";

const ln = (...parts: (string | Tok)[]): Tok[] => parts.map((p) => (typeof p === "string" ? [p, "ink"] : p));
const A = (s: string): Tok => [s, "accent"];
const R = (s: string): Tok => [s, "red"];
const G = (s: string): Tok => [s, "gold"];

const BG_DESK: Backdrop = { src: "footage/developer-desk-night-pixabay-369865.mp4", dur: 10, pos: "50% 50%", dim: 0.74 };
const BG_TERM: Backdrop = { src: "footage/programmer-typing-terminal-pixabay-136268.mp4", dur: 5, pos: "50% 45%", dim: 0.76, from: 40 };
const BG_SERVER: Backdrop = { src: "footage/server-room-lights-pixabay-391370.mp4", dur: 5, pos: "50% 50%", dim: 0.72 };
const BG_PHOTO: Backdrop = { src: "footage/photographer-reviewing-photos-pixabay-251587.mp4", dur: 8, pos: "50% 40%", dim: 0.74 };

const CURL = "curl -fsSL https://sunmodza.github.io/picgrep/install.sh | sh";
const Q_CAT = 'picgrep -r "cat{2} on sofa -dog" ./photos';
const Q_ERR = "picgrep -r -l '-dark text:/Error 500/ @top' ./screenshots";
const Q_INV = "picgrep -r '-blur text:/INV-\\d+/' ./invoices";
const CMD_SKILL = "npx skills add sunmodza/picgrep";
const CMD_CLIP = "picgrep setup --with-clip";

export const SCENES: Record<SceneId, Shot[]> = {
  // ---------------- s1 hook / title ----------------
  s1: [
    { w: 1.2, v: { k: "slam", lines: [ln("TOP ", A("5"))], sub: "picgrep trên VPS Linux" }, bg: BG_DESK },
    { w: 1.25, v: { k: "stat", value: "F1 1.000", label: "OCR + vị trí", sub: "picgrep" } },
    { w: 1.2, v: { k: "stat", value: "54 ms", label: "warm", sub: "F1 1.000 · 24/24" }, bg: BG_DESK },
    { w: 1.3, v: { k: "slam", lines: [ln("Grep được ", A("cả ảnh?"))], sub: "ripgrep cho ảnh · 100% local" } },
  ],

  // ---------------- s2 (#5) ripgrep cho ảnh ----------------
  s2: [
    { w: 1.25, v: { k: "slam", lines: [ln("Thường thì grep"), ln("chỉ quét ", A("chữ"))], sub: "văn bản trong terminal" } },
    { w: 1.25, v: { k: "slam", lines: [ln("picgrep là"), ln(A("ripgrep cho ảnh"))], sub: "grep cho ảnh local" }, bg: BG_TERM },
    { w: 1.15, v: { k: "grid", title: "picgrep hiểu ảnh bằng:", items: [{ t: "object" }, { t: "layout" }, { t: "OCR regex" }, { t: "CLIP" }] } },
    { w: 1.05, v: { k: "bigword", word: "object", sub: "đếm vật thể trong ảnh: cat{2}, person{2}" } },
    { w: 1.05, v: { k: "bigword", word: "layout", sub: "vị trí tương đối: on sofa, @top" } },
    { w: 1.1, v: { k: "query", tokens: [A("text:"), A("/Error 500/")], caption: "OCR regex", sub: "đọc chữ viết trong ảnh" } },
    { w: 1.05, v: { k: "bigword", word: "CLIP", sub: "tìm theo mô tả hình ảnh" }, bg: BG_TERM },
    { w: 1.1, v: { k: "stat", value: "100%", label: "local", sub: "chạy ngay trên máy" } },
    { w: 1.2, v: { k: "checks", title: "chạy 100% local", items: [{ t: "offline-ready" }, { t: "read-only" }, { t: "không telemetry" }] } },
    { w: 1.05, v: { k: "bigword", word: "offline", sub: "read-only · zero telemetry" }, bg: BG_TERM },
    { w: 1.05, v: { k: "stat", value: "0", label: "telemetry", sub: "không gửi dữ liệu ra ngoài" } },
    { w: 1.2, v: { k: "slam", lines: [ln("100% ", A("local")), ln("không ", A("telemetry"))], sub: "offline · read-only" } },
  ],

  // ---------------- s3 (#5) cài một lệnh ----------------
  s3: [
    { w: 1.2, v: { k: "slam", lines: [ln("Trên ", A("VPS Linux"))], sub: "cài một lệnh là xong" } },
    { w: 1.15, v: { k: "bigword", word: "1 lệnh", sub: "picgrep + ONNX Runtime + model starter" } },
    { w: 1.15, v: { k: "grid", title: "một lệnh cài kèm:", items: [{ t: "picgrep" }, { t: "ONNX Runtime" }, { t: "model starter" }] } },
    { w: 1.38, v: { k: "terminal", cmds: [CURL], caption: "cài picgrep bằng một lệnh" } },
    { w: 1.25, v: { k: "checks", title: "cài kèm sẵn", items: [{ t: "picgrep" }, { t: "ONNX Runtime v1.20.1" }, { t: "blur/color" }, { t: "object detection" }, { t: "OCR" }] } },
    { w: 1.15, v: { k: "bigword", word: "ONNX Runtime", sub: "v1.20.1 · bundle trong archive" } },
    { w: 1.15, v: { k: "stat", value: "v1.20.1", label: "ONNX Runtime", sub: "kèm THIRD_PARTY_NOTICES.txt" } },
    { w: 1.15, v: { k: "stats", items: [{ v: "Rust", l: "ngôn ngữ" }, { v: "MIT", l: "license" }] } },
    { w: 1.15, v: { k: "bigword", word: "Rust", sub: "viết bằng Rust · license MIT" } },
    { w: 1.15, v: { k: "grid", title: "model starter", items: [{ t: "blur/color" }, { t: "object detection" }, { t: "OCR" }] } },
    { w: 1.15, v: { k: "bigword", word: "blur/color", sub: "-blur · -dark: ảnh mờ, ảnh tối" } },
    { w: 1.15, v: { k: "bigword", word: "object detection", sub: "đếm vật thể: person{2}, cat{2}" } },
    { w: 1.15, v: { k: "bigword", word: "OCR", sub: "text:/Error 500/ · text:/INV-\\d+/" } },
    { w: 1.15, v: { k: "stat", value: "3", label: "model starter", sub: "blur/color · object detection · OCR" } },
    { w: 1.15, v: { k: "slam", lines: [ln("Cài xong,"), ln("gõ thêm ", A("vocab"))], sub: "lệnh thứ hai" } },
    { w: 1.3, v: { k: "terminal", cmds: ["picgrep vocab"], caption: "xong gõ picgrep vocab" } },
    { w: 1.1, v: { k: "bigword", word: "vocab", sub: "kiểm tra vocab đã cài" } },
    { w: 1.15, v: { k: "stats", items: [{ v: "318 ★", l: "GitHub" }, { v: "Rust", l: "ngôn ngữ" }, { v: "MIT", l: "license" }] } },
    { w: 1.15, v: { k: "checks", title: "trên VPS Linux", items: [{ t: "picgrep" }, { t: "ONNX Runtime v1.20.1" }, { t: "starter models" }] } },
    { w: 1.15, v: { k: "bigword", word: "VPS Linux", sub: "cài một lệnh, xong gõ vocab" } },
    { w: 1.15, v: { k: "slam", lines: [ln("Một lệnh."), ln("Có ", A("picgrep"))], sub: "kèm ONNX Runtime v1.20.1" } },
    { w: 1.15, v: { k: "stat", value: "v0.3.6", label: "bản mới nhất", sub: "release 2027-01-01" } },
    { w: 1.15, v: { k: "bigword", word: "picgrep", sub: "grep cho ảnh, chạy trên VPS Linux" } },
    { w: 1.15, v: { k: "stats", items: [{ v: "ONNX", l: "Runtime v1.20.1" }, { v: "OCR", l: "model starter" }] } },
    { w: 1.2, v: { k: "slam", lines: [ln("Cài một lệnh,"), ln("gõ ", A("vocab"))], sub: "xong là chạy" } },
  ],

  // ---------------- s4 (#4) đếm object, bắt lỗi ----------------
  s4: [
    { w: 1.2, v: { k: "query", tokens: [A("cat"), A("{2}"), " on ", A("sofa"), " ", R("-dog")], caption: "truy vấn kiểu grep cho ảnh", sub: "2 con mèo, trên sofa, không có chó" } },
    { w: 1.3, v: { k: "terminal", cmds: [Q_CAT], caption: "đếm object + layout + loại trừ" } },
    { w: 1.1, v: { k: "rows", title: "từ không tiền tố", rows: [["cat · sofa · dog", "vật thể thấy trong ảnh (object detector)"]] } },
    { w: 1.1, v: { k: "query", tokens: [A("text:"), A("/Error 500/")], caption: "chỉ text: mới đọc chữ viết trong ảnh" } },
    { w: 1.1, v: { k: "rows", title: "phân biệt", rows: [["cat, sofa, dog", "vật thể trong ảnh"], ["text:/…/", "chữ viết trong ảnh"]] } },
    { w: 1.15, v: { k: "bigword", word: "text:", sub: "đọc chữ viết trong ảnh" } },
    { w: 1.2, v: { k: "stat", value: "5", label: "match cho cat{2}", sub: "5 ảnh cùng 2 con mèo = 5 match" } },
    { w: 1.1, v: { k: "bigword", word: "từng ảnh", sub: "count theo từng ảnh · không gom burst shot" } },
    { w: 1.1, v: { k: "slam", lines: [ln("Detector"), ln("có thể ", A("sai"))], sub: "detectors make mistakes" } },
    { w: 1.2, v: { k: "checks", title: "bắt lỗi detector", items: [{ t: "--explain", d: "xem số đếm và ngưỡng confidence" }, { t: "--contact-sheet", d: "vẽ box lên các match" }] } },
    { w: 1.1, v: { k: "bigword", word: "--explain", sub: "số đếm + ngưỡng confidence" } },
    { w: 1.1, v: { k: "bigword", word: "--contact-sheet", sub: "vẽ box lên các match" } },
    { w: 1.15, v: { k: "query", tokens: [A("cat"), "~0.7", A("{2}")], caption: "tăng ngưỡng confidence", sub: "chỉ đếm mèo confidence ≥ 70%" } },
    { w: 1.1, v: { k: "stat", value: "0.7", label: "ngưỡng confidence", sub: "cat~0.7{2}" } },
    { w: 1.15, v: { k: "slam", lines: [ln("cat", A("~0.7{2}"))], sub: "chỉ đếm mèo confidence ≥ 70%" } },
    { w: 1.15, v: { k: "stats", items: [{ v: "cat{2}", l: "2 con mèo / ảnh" }, { v: "-dog", l: "loại ảnh có chó" }, { v: "@top", l: "vị trí trong ảnh" }] } },
  ],

  // ---------------- s5 (#4) OCR regex + vị trí ----------------
  s5: [
    { w: 1.2, v: { k: "slam", lines: [ln("Ảnh chụp màn hình"), ln("lọc kiểu ", A("grep"))] } },
    { w: 1.2, v: { k: "query", tokens: [A("-dark"), " ", A("text:"), A("/Error 500/"), " ", A("@top")], caption: "screenshot: tối, có Error 500", sub: "lỗi nằm gần mép trên (@top)" } },
    { w: 1.38, v: { k: "terminal", cmds: [Q_ERR], caption: "lọc ảnh chụp màn hình" } },
    { w: 1.2, v: { k: "query", tokens: [A("-blur"), " ", A("text:"), A("/INV-\\d+/")], caption: "hóa đơn: sắc nét, có số INV-…", sub: "-blur · text:/INV-\\d+/" } },
    { w: 1.38, v: { k: "terminal", cmds: [Q_INV], caption: "lọc hóa đơn" } },
    { w: 1.15, v: { k: "bigword", word: "OCR + vị trí", sub: "chữ trong ảnh + @top / @bottom" } },
    { w: 1.2, v: { k: "stat", value: "F1 1.000", label: "OCR + vị trí", sub: "24/24 đúng" } },
    { w: 1.2, v: { k: "stats", items: [{ v: "24/24", l: "đúng" }, { v: "53,6 ms", l: "warm" }] } },
    { w: 1.1, v: { k: "bigword", word: "53,6 ms", sub: "warm · OCR + vị trí" } },
    { w: 1.3, v: { k: "compare", title: "OCR + vị trí", rows: [{ label: "F1", a: { name: "picgrep", value: "1.000", frac: 1 }, b: { name: "rclip", value: "0.500", frac: 0.5 } }, { label: "warm", a: { name: "picgrep", value: "53,6 ms", frac: 0.22 }, b: { name: "rclip", value: "244,1 ms", frac: 1 } }] } },
    { w: 1.2, v: { k: "slam", lines: [ln("rclip F1 ", A("0.500"))], sub: "do lẫn @top với @bottom" } },
    { w: 1.2, v: { k: "rows", title: "@top vs @bottom", rows: [["@top", "picgrep F1 1.000 (24/24)"], ["@bottom", "rclip lẫn vị trí → F1 0.500"]] } },
    { w: 1.1, v: { k: "bigword", word: "F1 1.000", sub: "OCR + vị trí · 24/24" } },
    { w: 1.1, v: { k: "stat", value: "12/24", label: "rclip chỉ đúng 12/24", sub: "F1 0.500" } },
    { w: 1.2, v: { k: "checks", title: "OCR + vị trí", items: [{ t: "-dark", d: "ảnh tối" }, { t: "-blur", d: "ảnh sắc nét" }, { t: "@top", d: "gần mép trên" }, { t: "text:/regex/", d: "chữ khớp regex" }] } },
    { w: 1.15, v: { k: "bigword", word: "Error 500", sub: "-dark text:/Error 500/ @top" } },
    { w: 1.15, v: { k: "bigword", word: "hóa đơn", sub: "-blur text:/INV-\\d+/" } },
    { w: 1.2, v: { k: "slam", lines: [ln("-dark · -blur"), ln(A("text: · @top"))], sub: "F1 1.000 · 53,6 ms warm" } },
  ],

  // ---------------- s6 (#3) số đo bằng v0.2.1 ----------------
  s6: [
    { w: 1.2, v: { k: "slam", lines: [ln("Benchmark đo bằng"), ln(A("picgrep v0.2.1"))] } },
    { w: 1.1, v: { k: "bigword", word: "v0.2.1", sub: "phiên bản được đo benchmark" } },
    { w: 1.2, v: { k: "rows", title: "phiên bản", rows: [["v0.2.1", "bản đo benchmark"], ["v0.3.6", "bản mới nhất"]] } },
    { w: 1.15, v: { k: "slam", lines: [ln("Không phải"), ln(R("v0.3.6"))], sub: "v0.3.6 chỉ là bugfix" } },
    { w: 1.15, v: { k: "stat", value: "v0.3.6", label: "bản mới nhất", sub: "chỉ là bugfix" } },
    { w: 1.2, v: { k: "checks", title: "nguồn so sánh trực tiếp", items: [{ t: "rclip v5.1.6" }, { t: "czkawka 12.0.2" }] } },
    { w: 1.1, v: { k: "bigword", word: "rclip v5.1.6", sub: "được so trực tiếp" } },
    { w: 1.1, v: { k: "bigword", word: "czkawka 12.0.2", sub: "được so trực tiếp" } },
    { w: 1.15, v: { k: "grid", title: "nguồn chỉ so với", items: [{ t: "rclip v5.1.6" }, { t: "czkawka 12.0.2" }] } },
    { w: 1.2, v: { k: "slam", lines: [ln("Không có số"), ln("với ", R("ripgrep"))], sub: "hay grep" } },
    { w: 1.2, v: { k: "checks", title: "không có số trực tiếp", items: [{ t: "ripgrep", state: "cross" }, { t: "grep", state: "cross" }] } },
    { w: 1.1, v: { k: "bigword", word: "ripgrep · grep", sub: "không có số trực tiếp" } },
    { w: 1.2, v: { k: "stat", value: "CPU-only", label: "Intel Core Ultra 7 270K Plus", sub: "bằng picgrep v0.2.1" } },
    { w: 1.15, v: { k: "slam", lines: [ln("Nhớ: ", A("v0.2.1"))], sub: "không phải bản mới nhất v0.3.6" } },
    { w: 1.15, v: { k: "grid", title: "so sánh trực tiếp", items: [{ t: "rclip v5.1.6" }, { t: "czkawka 12.0.2" }] } },
  ],

  // ---------------- s7 (#3) cơ chế ----------------
  s7: [
    { w: 1.2, v: { k: "slam", lines: [ln("Cơ chế: check"), ln(A("rẻ trước"))], sub: "cheapest trước, expensive sau" } },
    { w: 1.3, v: { k: "pipeline", steps: [{ t: "Check rẻ trước", d: "cheapest trước, expensive sau" }, { t: "Dừng ngay", d: "khi kết quả đã quyết định" }, { t: "Cache detection local", d: "requery chỉ vài ms" }] } },
    { w: 1.1, v: { k: "bigword", word: "Dừng sớm", sub: "kết quả quyết định là dừng" }, bg: BG_SERVER },
    { w: 1.2, v: { k: "checks", title: "engine", items: [{ t: "check rẻ trước" }, { t: "dừng ngay khi đã quyết định" }, { t: "cache detection local" }] } },
    { w: 1.15, v: { k: "bigword", word: "cache local", sub: "requery và tinh ngưỡng chỉ vài ms" } },
    { w: 1.2, v: { k: "stats", items: [{ v: "5.000", l: "ảnh trong cache" }, { v: "174 ms", l: "requery" }, { v: "28.700", l: "img/s" }] } },
    { w: 1.15, v: { k: "stat", value: "174 ms", label: "requery 5.000 ảnh", sub: "số v0.1.0" }, bg: BG_SERVER },
    { w: 1.15, v: { k: "stat", value: "28.700", label: "ảnh mỗi giây", sub: "số v0.1.0 · cache 5.000 ảnh" } },
    { w: 1.15, v: { k: "stat", value: "18 MB", label: "RAM", sub: "cache 5.000 ảnh · số v0.1.0" } },
    { w: 1.1, v: { k: "bigword", word: "v0.1.0", sub: "số cache 5.000 ảnh" } },
    { w: 1.15, v: { k: "bigword", word: "5.000 ảnh", sub: "cache detection local" }, bg: BG_SERVER },
    { w: 1.15, v: { k: "slam", lines: [ln("Rẻ trước."), ln("Dừng ", A("sớm."))] } },
    { w: 1.15, v: { k: "stats", items: [{ v: "174 ms", l: "requery" }, { v: "18 MB", l: "RAM" }] } },
    { w: 1.15, v: { k: "bigword", word: "28.700 img/s", sub: "174 ms cho 5.000 ảnh" }, bg: BG_SERVER },
    { w: 1.2, v: { k: "checks", title: "số v0.1.0", items: [{ t: "174 ms", d: "requery 5.000 ảnh" }, { t: "28.700 img/s", d: "tốc độ requery" }, { t: "18 MB", d: "RAM" }] } },
  ],

  // ---------------- s8 (#2) loại trừ & trùng ảnh ----------------
  s8: [
    { w: 1.25, v: { k: "query", tokens: [A("person"), " ", R("-car"), " ", R("-bus"), " ", R("-truck")], caption: "loại trừ kiểu grep", sub: "người, không ô tô / bus / xe tải" } },
    { w: 1.2, v: { k: "bigword", word: "person -car -bus -truck", sub: "loại trừ nhiều vật thể một lúc" } },
    { w: 1.2, v: { k: "stat", value: "F1 0.946", label: "loại trừ", sub: "57 ms warm" } },
    { w: 1.3, v: { k: "compare", title: "loại trừ person -car -bus -truck", rows: [{ label: "F1", a: { name: "picgrep", value: "0.946", frac: 0.946 }, b: { name: "rclip", value: "0.630", frac: 0.63 } }] } },
    { w: 1.1, v: { k: "stat", value: "0.630", label: "rclip F1", sub: "picgrep 0.946 · 57 ms warm" } },
    { w: 1.15, v: { k: "bigword", word: "--similar", sub: "tìm ảnh trùng / gần giống" } },
    { w: 1.15, v: { k: "stat", value: "F1 1.000", label: "--similar", sub: "near-duplicate" } },
    { w: 1.2, v: { k: "stats", items: [{ v: "55 ms", l: "cold" }, { v: "29,1 MB", l: "RAM" }] } },
    { w: 1.3, v: { k: "compare", title: "--similar: F1 1.000", rows: [{ label: "thời gian cold", a: { name: "picgrep", value: "55 ms", frac: 0.05 }, b: { name: "rclip", value: "1,161 s", frac: 1 } }, { label: "RAM", a: { name: "picgrep", value: "29,1 MB", frac: 0.07 }, b: { name: "rclip", value: "414 MB", frac: 1 } }] } },
    { w: 1.2, v: { k: "stat", value: "21×", label: "nhanh hơn rclip", sub: "55 ms so với 1,161 giây" } },
    { w: 1.2, v: { k: "stat", value: "14×", label: "ít RAM hơn", sub: "29,1 MB so với 414 MB" } },
    { w: 1.15, v: { k: "slam", lines: [ln(A("21× nhanh")), ln(A("14× ít RAM"))], sub: "--similar: F1 1.000" } },
    { w: 1.15, v: { k: "bigword", word: "1,161 s", sub: "rclip · 414 MB · --similar" } },
    { w: 1.1, v: { k: "bigword", word: "CLIP", sub: "open-concept" } },
    { w: 1.3, v: { k: "compare", title: "CLIP warm", rows: [{ label: "thời gian warm", a: { name: "picgrep", value: "508 ms", frac: 1 }, b: { name: "rclip", value: "240 ms", frac: 0.47 } }] } },
    { w: 1.15, v: { k: "stat", value: "240 ms", label: "rclip warm", sub: "nhanh hơn 508 ms" } },
    { w: 1.15, v: { k: "stat", value: "508 ms", label: "picgrep warm", sub: "CLIP open-concept" } },
    { w: 1.25, v: { k: "slam", lines: [ln("CLIP warm:"), ln("rclip ", A("nhanh hơn"))], sub: "240 ms so với 508 ms" } },
    { w: 1.25, v: { k: "checks", title: "kết quả v0.2.1", items: [{ t: "Loại trừ", d: "F1 0.946 · 57 ms warm" }, { t: "--similar", d: "F1 1.000 · 21× nhanh, 14× ít RAM" }, { t: "CLIP warm", d: "rclip 240 ms vs picgrep 508 ms" }] } },
    { w: 1.1, v: { k: "bigword", word: "loại trừ", sub: "person -car -bus -truck" } },
    { w: 1.15, v: { k: "slam", lines: [ln("Trùng ảnh:"), ln(A("55 ms cold"))], sub: "--similar · F1 1.000" } },
    { w: 1.15, v: { k: "stats", items: [{ v: "21×", l: "nhanh hơn" }, { v: "14×", l: "ít RAM hơn" }] } },
    { w: 1.15, v: { k: "bigword", word: "F1 0.946", sub: "person -car -bus -truck · 57 ms" } },
    { w: 1.15, v: { k: "slam", lines: [ln("--similar"), ln(A("21× nhanh"))], sub: "F1 1.000 · 55 ms cold" } },
  ],

  // ---------------- s9 (#1 gold) agent + offline ----------------
  s9: [
    { w: 1.2, v: { k: "slam", lines: [ln("Chạy local nên"), ln("agent ", A("dùng được"))] }, bg: BG_PHOTO },
    { w: 1.15, v: { k: "bigword", word: "MCP server", sub: "chạy local qua stdio" } },
    { w: 1.15, v: { k: "stat", value: "9", label: "typed tools", sub: "MCP server · stdio" } },
    { w: 1.2, v: { k: "grid", title: "MCP server", items: [{ t: "9 typed tools" }, { t: "local stdio" }, { t: "args: mcp" }] } },
    { w: 1.38, v: { k: "terminal", cmds: [CMD_SKILL], caption: "hoặc thêm skill cho agent" } },
    { w: 1.15, v: { k: "slam", lines: [ln("Hoặc "), ln(A("npx skills add"))], sub: "sunmodza/picgrep" }, bg: BG_PHOTO },
    { w: 1.2, v: { k: "bigword", word: "AgenticBench-V1", sub: "F1 0.953 · pass 100%" } },
    { w: 1.2, v: { k: "stats", items: [{ v: "F1 0.953", l: "AgenticBench-V1" }, { v: "100%", l: "pass" }] } },
    { w: 1.2, v: { k: "stats", items: [{ v: "1,61M", l: "token" }, { v: "50", l: "ảnh mở" }] } },
    { w: 1.1, v: { k: "stat", value: "1,61M", label: "token", sub: "AgenticBench-V1" } },
    { w: 1.1, v: { k: "stat", value: "50", label: "ảnh mở", sub: "AgenticBench-V1" } },
    { w: 1.1, v: { k: "bigword", word: "Offline", sub: "preload model trước" }, bg: BG_PHOTO },
    { w: 1.38, v: { k: "terminal", cmds: [CMD_CLIP], caption: "offline thì preload CLIP" } },
    { w: 1.15, v: { k: "bigword", word: "--no-auto-install", sub: "thêm khi query offline / air-gapped" } },
    { w: 1.2, v: { k: "checks", title: "chạy offline", items: [{ t: "setup --with-clip", d: "preload model CLIP" }, { t: "--no-auto-install", d: "không tự tải thêm khi query" }] } },
    { w: 1.15, v: { k: "slam", lines: [ln("Offline"), ln("vẫn ", G("chạy"))], sub: "air-gapped · 100% local" } },
    { w: 1.15, v: { k: "stat", value: "args: mcp", label: "config cho MCP server", sub: "command: picgrep · local stdio" } },
    { w: 1.15, v: { k: "bigword", word: "F1 0.953", sub: "AgenticBench-V1 · pass 100%" } },
    { w: 1.2, v: { k: "slam", lines: [ln("100% ", G("local")), ln("cho ", G("AI agent"))], sub: "MCP · skill · offline" }, bg: BG_PHOTO },
  ],

  // ---------------- s10 outro ----------------
  s10: [
    { w: 1.25, v: { k: "slam", lines: [ln(G("picgrep")), ln("ripgrep cho ảnh")], sub: "318 ★ · Rust · MIT" }, bg: BG_DESK },
    { w: 1.15, v: { k: "bigword", word: "Lưu video", sub: "để thử sau" } },
    { w: 1.15, v: { k: "bigword", word: "Theo dõi", sub: "để xem thêm" } },
    { w: 1.2, v: { k: "stat", value: "F1 1.000", label: "OCR + vị trí", sub: "54 ms warm" } },
    { w: 1.25, v: { k: "stats", items: [{ v: "F1 1.000", l: "OCR + vị trí" }, { v: "54 ms", l: "warm" }, { v: "24/24", l: "đúng" }] } },
    { w: 1.2, v: { k: "slam", lines: [ln("Tìm ảnh"), ln("bằng ", G("grep"))], sub: "picgrep · 100% local" }, bg: BG_DESK },
    { w: 1.15, v: { k: "bigword", word: "v0.2.1", sub: "nhớ: benchmark là v0.2.1" } },
    { w: 1.2, v: { k: "stats", items: [{ v: "318 ★", l: "GitHub" }, { v: "Rust", l: "ngôn ngữ" }, { v: "MIT", l: "license" }] } },
    { w: 1.25, v: { k: "slam", lines: [ln("Lưu video"), ln("Theo dõi kênh")], sub: "picgrep — ripgrep cho ảnh" } },
    { w: 1.2, v: { k: "bigword", word: "picgrep", sub: "ripgrep cho ảnh · 100% local" } },
  ],
};

export const SCENE_IDS: SceneId[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"];

export type SubShot = { from: number; to: number; shot: Shot };

// Turn a scene's weighted shots into frame ranges snapped to the music's beats.
export function buildCuts(
  shots: Shot[],
  sceneStart: number,
  sceneLen: number,
  beats: number[],
): SubShot[] {
  const W = shots.reduce((s, x) => s + x.w, 0);
  const n = shots.length;
  const raw: number[] = [sceneStart];
  let acc = 0;
  for (let i = 1; i < n; i++) {
    acc += shots[i - 1].w;
    raw.push(sceneStart + Math.round((acc / W) * sceneLen));
  }
  raw.push(sceneStart + sceneLen);
  // Snap interior cuts to beats when it keeps every gap in a fast-cut range.
  const best = (f: number) => beats.reduce((a, b) => (Math.abs(b - f) < Math.abs(a - f) ? b : a), beats[0] ?? f);
  const cuts = [...raw];
  for (let i = 1; i < n; i++) {
    const snapped = Math.round(best(raw[i]));
    const prev = cuts[i - 1];
    const next = raw[i + 1];
    if (Math.abs(snapped - raw[i]) <= 14 && snapped - prev >= 34 && snapped - prev <= 86 && next - snapped >= 34) {
      cuts[i] = snapped;
    }
  }
  // Guarantee no gap over 1.5s: pull an overshooting cut back.
  for (let i = 1; i < n; i++) {
    if (cuts[i] - cuts[i - 1] > 88) cuts[i] = cuts[i - 1] + 88;
  }
  for (let i = n - 1; i >= 0; i--) {
    if (cuts[i + 1] - cuts[i] > 88 && cuts[i + 1] - 88 > cuts[i - 1]) cuts[i] = cuts[i + 1] - 88;
  }
  return shots.map((shot, i) => ({ from: cuts[i], to: cuts[i + 1], shot }));
}

