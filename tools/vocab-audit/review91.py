"""SNAPSHOT (applied 2026-12-01; do not re-run: the old ids no longer exist). Review of the 91 unverified words and the 59 inflected headwords (proposals only).

Usage (repo root): python3 tools/vocab-audit/review91.py WIKTIONARY_JSON REPLACEMENTS_JSON
  WIKTIONARY_JSON   {id: {"title", "pos"}} from the Wiktionary API (entry exists + POS headings only)
  REPLACEMENTS_JSON {word: {"ipa", "tsl_rank", "sfi", "wordnet_pos"}} from CMUdict / TSL 1.2 / OEWN
Writes docs/vocab-audit/VOCAB_REVIEW_91.md, VOCAB_REVIEW_91.csv, VOCAB_RECOMMENDED_CHANGES.md,
VOCAB_QUALITY_REPORT.md. Nothing in web/src is changed.
"""
import csv, json, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs/vocab-audit"
audit = {r["id"]: r for r in json.load(open(ROOT / "tools/vocab-audit/audit.json"))}
words = {w["id"]: w for w in json.load(open(ROOT / "tools/vocab/words.json"))}
wikt = json.load(open(sys.argv[1]))
reps = json.load(open(sys.argv[2]))

# id: (group, proposed priority, TOEIC context, explanation, replacement word or "")
# Groups: A keep (High), B keep as Supporting, C normalise headword, D replace (phrase kept as a collocation), E review.
D = {
  "entr-e": ("A", "core", "Thực đơn, đặt tiệc (Part 3, 7).", "Lỗi mã hóa của audit lần trước: TSL 1.2 có 'entrée' (hạng 714). Sau khi sửa, từ này có bằng chứng TSL.", ""),
  "round-trip": ("A", "high", "Vé, giá vé trong thông báo và email đặt vé (Part 4, 7).", "Rất thường gặp trong ngữ cảnh du lịch. Wiktionary ghi là danh từ/động từ; dạng 'round-trip ticket' là danh từ dùng như tính từ: đề xuất ghi chú từ loại.", ""),
  "entry-level": ("A", "high", "Tin tuyển dụng (Part 7).", "Cụm chuẩn trong mô tả vị trí; Wiktionary có mục từ (adj).", ""),
  "inbox": ("A", "high", "Email công việc (Part 3, 7).", "Từ cơ bản của email văn phòng; Wiktionary có mục từ (n).", ""),
  "whiteboard": ("A", "high", "Tranh Part 1 phòng họp, hội thoại Part 3.", "Vật thể văn phòng hay xuất hiện trong mô tả tranh; Wiktionary có mục từ (n).", ""),
  "so-that": ("A", "high", "Liên từ chỉ mục đích trong Part 5, 6.", "Điểm ngữ pháp thật của Part 5 (so that + mệnh đề). Không có trong các danh sách vì danh sách chỉ ghi từ đơn; Wiktionary có mục từ (conj). Dạng 'so that' có trong ETS Handbook.", ""),
  "non-refundable": ("A", "high", "Vé, đặt phòng, điều kiện hủy (Part 4, 7).", "Thường gặp trong điều kiện vé/đặt chỗ; Wiktionary có mục từ (adj).", ""),
  "overbooked": ("A", "high", "Thông báo sân bay, khách sạn (Part 4).", "Tình huống quen thuộc trong bài nói Part 4; Wiktionary có mục từ (adj).", ""),
  "cost-cutting": ("A", "high", "Bài báo kinh doanh, memo (Part 7).", "Dạng 'cost-cutting' xuất hiện trong ETS L&R Sample Test; WordNet có mục từ (n).", ""),
  "high-quality": ("A", "high", "Quảng cáo sản phẩm (Part 4, 7).", "Tính từ ghép rất phổ biến trong quảng cáo; WordNet có 'high quality' (n). Các thành phần đều thông dụng.", ""),
  "backorder": ("B", "supporting", "Email tình trạng đơn hàng: 'on backorder' (Part 7).", "Có giá trị trong chủ đề giao hàng nhưng không có bằng chứng tần suất; Wiktionary có mục từ (n, v).", ""),
  "onboarding": ("B", "supporting", "Email nhân sự cho nhân viên mới (Part 7).", "Từ công sở hiện đại; Wiktionary có mục từ. Không có trong TSL (corpus 2016).", ""),
  "sticky-note": ("B", "supporting", "Tranh Part 1, hội thoại văn phòng.", "Vật thể văn phòng; Wiktionary có mục từ (n).", ""),
  "mailroom": ("B", "supporting", "Hội thoại văn phòng về bưu kiện (Part 3).", "Có mục từ Wiktionary; tần suất chưa có bằng chứng.", ""),
  "kickoff-meeting": ("B", "supporting", "Email/hội thoại về dự án (Part 3, 7).", "Có mục từ Wiktionary; hữu ích nhưng không cốt lõi.", ""),
  "breakout-session": ("B", "supporting", "Chương trình hội nghị (Part 7).", "Có mục từ Wiktionary; xuất hiện trong lịch hội thảo.", ""),
  "legroom": ("B", "supporting", "Quảng cáo hãng bay (Part 4).", "Có mục từ Wiktionary; phạm vi hẹp.", ""),
  "in-flight": ("B", "supporting", "Thông báo trên máy bay (Part 4).", "Hữu ích trong chủ đề bay. Wiktionary ghi 'in flight' (cụm giới từ); 'in-flight' viết gạch nối khi đứng trước danh từ.", ""),
  "e-ticket": ("B", "supporting", "Email xác nhận vé (Part 7).", "Có mục từ Wiktionary.", ""),
  "self-checkout": ("B", "supporting", "Cửa hàng (Part 1, 3).", "Có mục từ Wiktionary.", ""),
  "barcode": ("B", "supporting", "Kho hàng, cửa hàng (Part 1, 3).", "Có mục từ Wiktionary (n, v).", ""),
  "reroute": ("B", "supporting", "Thông báo giao hàng/giao thông (Part 4).", "Có mục từ Wiktionary (v).", ""),
  "beachfront": ("B", "supporting", "Quảng cáo khách sạn (Part 4, 7).", "Có trong WordNet và Wiktionary.", ""),
  "non-disclosure-agreement": ("B", "supporting", "Hợp đồng, nhân sự (Part 7).", "Có mục từ Wiktionary; thuật ngữ hợp đồng thực tế nhưng không cốt lõi.", ""),
  "maternity-leave": ("B", "supporting", "Chính sách nhân sự (Part 7).", "Có mục từ Wiktionary.", ""),
  "on-the-job-training": ("B", "supporting", "Tin tuyển dụng: 'on-the-job training provided' (Part 7).", "Cụm hay gặp trong quảng cáo việc làm; chưa có mục từ riêng ở các nguồn đã tra.", ""),
  "severance-pay": ("B", "supporting", "Chính sách nhân sự (Part 7).", "Có mục từ Wiktionary.", ""),
  "work-life-balance": ("B", "supporting", "Bài viết về môi trường làm việc (Part 7).", "Có mục từ Wiktionary.", ""),
  "telecommute": ("B", "supporting", "Chính sách làm việc từ xa (Part 7).", "Có mục từ Wiktionary (v).", ""),
  "energy-efficient": ("B", "supporting", "Quảng cáo thiết bị (Part 4, 7).", "Có mục từ Wiktionary (adj).", ""),
  "free-up": ("B", "supporting", "Sắp xếp lịch (Part 2, 3).", "Cụm động từ có mục từ Wiktionary; hữu ích trong hội thoại lịch họp.", ""),
  "time-sensitive": ("B", "supporting", "Email công việc (Part 7).", "Có mục từ Wiktionary (adj).", ""),
  "dietary-restriction": ("B", "supporting", "Phiếu đăng ký sự kiện: 'please note any dietary restrictions' (Part 7).", "Gặp trong mẫu đăng ký tiệc/hội nghị; chưa có mục từ riêng.", ""),
  "rebook": ("B", "supporting", "Thông báo chuyến bay bị hủy (Part 4).", "Có mục từ Wiktionary (v).", ""),
  "upsell": ("B", "supporting", "Bán hàng (Part 3, 7).", "Có mục từ Wiktionary; thuật ngữ nghiệp vụ, không cốt lõi.", ""),
  "high-end": ("B", "supporting", "Quảng cáo sản phẩm (Part 7).", "Có mục từ Wiktionary.", ""),
  "overqualified": ("B", "supporting", "Tuyển dụng (Part 3, 7).", "Có mục từ Wiktionary.", ""),
  "app": ("B", "supporting", "Hướng dẫn dùng ứng dụng (Part 4, 7).", "Từ thông dụng hiện đại; Wiktionary có mục từ. Không có trong danh sách 2016.", ""),
  "username": ("B", "supporting", "Hướng dẫn đăng nhập (Part 7).", "Có mục từ Wiktionary.", ""),
  "cybersecurity": ("B", "supporting", "Thông báo IT (Part 7).", "Có mục từ Wiktionary; phạm vi hẹp.", ""),
  "carpool": ("B", "supporting", "Thông báo đi lại của công ty (Part 4, 7).", "Có mục từ Wiktionary.", ""),
  "ride-sharing": ("B", "supporting", "Đi lại (Part 7).", "Có mục từ Wiktionary.", ""),
  "keyword": ("B", "supporting", "Tiếp thị trực tuyến (Part 7).", "Có mục từ Wiktionary.", ""),
  "unsubscribe": ("B", "supporting", "Email tiếp thị (Part 7).", "Có mục từ Wiktionary (v).", ""),
  "rebrand": ("B", "supporting", "Bài báo kinh doanh (Part 7).", "Có mục từ Wiktionary (v).", ""),
  "showcase": ("B", "supporting", "Hội chợ, ra mắt sản phẩm (Part 4, 7).", "Wiktionary có cả danh từ và động từ; WordNet chỉ ghi danh từ.", ""),
  "webinar": ("B", "supporting", "Đào tạo trực tuyến (Part 4, 7).", "Có mục từ Wiktionary.", ""),
  "self-motivated": ("B", "supporting", "Tin tuyển dụng (Part 7).", "Có mục từ Wiktionary.", ""),
  "offline": ("B", "supporting", "Thông báo hệ thống (Part 4).", "Có mục từ Wiktionary.", ""),
  "uninstall": ("B", "supporting", "Hướng dẫn phần mềm (Part 7).", "Có mục từ Wiktionary (v).", ""),
  "team-building": ("B", "supporting", "Hoạt động công ty (Part 4, 7).", "Wiktionary ghi 'team building' (n); 'team-building' dùng trước danh từ.", ""),
  "multitask": ("B", "supporting", "Mô tả công việc (Part 7).", "Có mục từ Wiktionary (v).", ""),
  "overworked": ("B", "supporting", "Hội thoại về khối lượng việc (Part 3).", "Có mục từ Wiktionary (adj).", ""),
  "burnout": ("B", "supporting", "Bài viết về sức khỏe nơi làm việc (Part 7).", "Có mục từ Wiktionary.", ""),
  "rollout": ("B", "supporting", "Triển khai sản phẩm (Part 7).", "Có mục từ Wiktionary.", ""),
  "timesheet": ("B", "supporting", "Biểu mẫu nhân sự (Part 7).", "Có mục từ Wiktionary.", ""),
  "pre-order": ("B", "supporting", "Quảng cáo sản phẩm (Part 4, 7).", "Có mục từ Wiktionary (n, v, adj).", ""),
  "cashless": ("B", "supporting", "Thanh toán (Part 7).", "Có mục từ Wiktionary.", ""),
  "interest-free": ("B", "supporting", "Trả góp (Part 4, 7).", "Có mục từ Wiktionary.", ""),
  "tech-savvy": ("B", "supporting", "Tuyển dụng, khách hàng (Part 7).", "Có mục từ Wiktionary.", ""),
  "rsvp": ("B", "supporting", "Thư mời sự kiện (Part 7).", "Viết tắt thường gặp trong thư mời; Wiktionary có mục từ (v, n).", ""),
  "utensils": ("C", "supporting", "Nhà hàng, bếp (Part 1, 3).", "Headword đang ở số nhiều; nghĩa giống số ít. Đề xuất headword 'utensil' (n), ghi chú thường dùng số nhiều, giữ ví dụ hiện có.", "utensil"),
  "probation-period": ("C", "supporting", "Hợp đồng lao động (Part 7).", "'probation period' là cụm ghép theo nghĩa đen, không có mục từ riêng. Đề xuất headword 'probation' (n) và đưa 'probation period' vào collocations.", "probation"),
  "id-badge": ("C", "core", "An ninh tòa nhà (Part 4, 7).", "Không có mục từ 'ID badge'; từ chính là 'badge', có trong TSL 1.2 (hạng 457). Đề xuất headword 'badge' (n), giữ 'ID badge' làm collocation.", "badge"),
  "early-check-in": ("D", "", "Khách sạn.", "Cụm ghép theo nghĩa đen của 'check in' (đã có), không có mục từ riêng. Đưa vào collocations của 'check in'.", "unattended"),
  "check-in-counter": ("D", "", "Sân bay.", "Cụm ghép, không có mục từ riêng; đưa vào collocations của 'check in'.", "identification"),
  "check-in-time": ("D", "", "Khách sạn.", "Cụm ghép theo nghĩa đen; đưa vào collocations của 'check in'.", "periodically"),
  "online-check-in": ("D", "", "Sân bay.", "Cụm ghép theo nghĩa đen; đưa vào collocations của 'check in'.", "applicable"),
  "follow-up-meeting": ("D", "", "Họp.", "Cụm ghép; 'follow up' đã có. Đưa vào collocations của 'follow up'.", "overview"),
  "in-store-pickup": ("D", "", "Mua sắm.", "Cụm ghép; 'in-store' đã có. Đưa vào collocations của 'in-store'.", "showroom"),
  "contactless-payment": ("D", "", "Thanh toán.", "Cụm ghép; đưa vào collocations của 'payment'.", "paycheck"),
  "flagship-store": ("D", "", "Bán lẻ.", "Thuật ngữ thương hiệu, phạm vi hẹp; không có mục từ riêng.", "shortage"),
  "same-day-delivery": ("D", "", "Giao hàng.", "Cụm ghép; đưa vào collocations của 'delivery'.", "enclose"),
  "king-size-bed": ("D", "", "Khách sạn.", "Cụm mô tả, giá trị thi thấp; không có mục từ riêng.", "occupation"),
  "turndown-service": ("D", "", "Khách sạn.", "Dịch vụ khách sạn hạng sang, rất hẹp; không có mục từ riêng.", "exemption"),
  "in-room-safe": ("D", "", "Khách sạn.", "Cụm mô tả; không có mục từ riêng.", "hourly"),
  "chef-s-recommendation": ("D", "", "Nhà hàng.", "Cụm sở hữu theo nghĩa đen; đưa vào collocations của 'recommendation'.", "luncheon"),
  "messaging-app": ("D", "", "Công nghệ.", "Cụm ghép; đưa vào collocations của 'app'.", "correspondence"),
  "question-and-answer-session": ("D", "", "Hội nghị.", "Cụm ghép; đưa vào collocations của 'session'.", "precede"),
  "click-through-rate": ("D", "", "Tiếp thị số.", "Thuật ngữ chuyên ngành quảng cáo trực tuyến, ít phù hợp đề thi.", "directory"),
  "airtime": ("D", "", "Truyền hình.", "Thuật ngữ ngành phát sóng, phạm vi hẹp.", "preview"),
  "shopping-spree": ("D", "", "Mua sắm cá nhân.", "Ngôn ngữ đời thường, ít gặp trong ngữ cảnh công sở/thi.", "booklet"),
  "impulse-buy": ("D", "", "Mua sắm cá nhân.", "Ngôn ngữ đời thường, ít gặp trong ngữ cảnh thi.", "utility"),
  "window-shopping": ("D", "", "Mua sắm cá nhân.", "Hoạt động giải trí cá nhân, ít giá trị TOEIC.", "boardroom"),
  "bluetooth": ("D", "", "Công nghệ.", "Tên thương hiệu đã đăng ký (Bluetooth SIG), không phải từ vựng chung.", "disruption"),
  "gluten-free": ("D", "", "Thực đơn.", "Phạm vi hẹp (ăn kiêng); có thể giữ làm collocation trong ví dụ thực đơn.", "incur"),
  "pop-up": ("E", "", "Cửa hàng tạm (pop-up store) / cửa sổ bật lên.", "Hai nghĩa khác hẳn nhau; app chỉ có một mục. Cần quyết định giữ nghĩa nào hoặc tách.", ""),
  "cc": ("E", "", "Email.", "Viết tắt; trong đề thường xuất hiện ở phần đầu email (cc:) hơn là động từ. Cần quyết định giữ dạng động từ hay đổi sang ghi chú định dạng email.", ""),
  "markdown": ("E", "", "Bán lẻ.", "Đa nghĩa: giảm giá (bán lẻ) và ngôn ngữ định dạng văn bản. Nghĩa bán lẻ hợp TOEIC nhưng chưa có nguồn tần suất.", ""),
  "upfront": ("E", "", "Thanh toán: 'pay upfront' / 'upfront cost'.", "Từ loại thay đổi theo vị trí (adv/adj); Wiktionary ghi nhiều từ loại. Cần chọn nhãn từ loại và ví dụ đúng.", ""),
  "two-factor-authentication": ("E", "", "Bảo mật IT.", "Chưa tìm được mục từ cho cả cụm; nghĩa rõ nhưng phạm vi hẹp. Cân nhắc giữ ở Supporting hoặc thay.", ""),
}

# Replacement words: all in TOEIC Service List 1.2; IPA from CMUdict; examples written by us.
R = {
  "unattended": ("adj", "không có người trông", "left alone without anyone watching", "Please do not leave your luggage unattended.", "leave unattended; unattended bag; unattended vehicle"),
  "identification": ("n", "giấy tờ tùy thân; sự nhận dạng", "an official document that shows who you are", "Visitors must show photo identification at the front desk.", "photo identification; proof of identification; identification card"),
  "periodically": ("adv", "định kỳ", "from time to time, at regular intervals", "The safety equipment is checked periodically.", "check periodically; periodically review; updated periodically"),
  "applicable": ("adj", "áp dụng được, có liên quan", "affecting or relevant to a particular person or situation", "Fill in all applicable fields on the form.", "where applicable; applicable fees; applicable to"),
  "overview": ("n", "tổng quan", "a short description of the main facts", "The manager gave a brief overview of the project.", "give an overview; brief overview; overview of"),
  "showroom": ("n", "phòng trưng bày (sản phẩm)", "a large room where products are shown to customers", "The new models are on display in our showroom.", "car showroom; visit the showroom; showroom floor"),
  "paycheck": ("n", "phiếu lương, tiền lương", "a payment of wages to an employee", "Overtime pay will appear on your next paycheck.", "monthly paycheck; receive a paycheck; paycheck deduction"),
  "shortage": ("n", "sự thiếu hụt", "a situation in which there is not enough of something", "A shortage of parts has delayed production.", "staff shortage; shortage of; face a shortage"),
  "enclose": ("v", "gửi kèm (trong thư)", "to put something in an envelope or package with a letter", "Please find enclosed a copy of the signed contract.", "enclose a check; enclosed document; please find enclosed"),
  "occupation": ("n", "nghề nghiệp", "a person's job or profession", "Please state your name and occupation on the form.", "current occupation; list your occupation; occupation field"),
  "exemption": ("n", "sự miễn (thuế, phí)", "official permission not to pay or do something", "Nonprofit groups may apply for a tax exemption.", "tax exemption; fee exemption; apply for an exemption"),
  "hourly": ("adj", "theo giờ", "done or paid every hour", "Part-time staff are paid an hourly wage.", "hourly rate; hourly wage; hourly basis"),
  "luncheon": ("n", "tiệc trưa (trang trọng)", "a formal lunch, often for a group or event", "The awards luncheon will be held in the main ballroom.", "business luncheon; awards luncheon; host a luncheon"),
  "correspondence": ("n", "thư từ, sự trao đổi thư từ", "letters and e-mails sent and received", "All correspondence with clients is stored in this folder.", "business correspondence; previous correspondence; correspondence with"),
  "precede": ("v", "diễn ra trước", "to happen or come before something", "A short reception will precede the awards ceremony.", "precede the meeting; immediately precede; preceded by"),
  "directory": ("n", "danh bạ; sơ đồ chỉ dẫn", "a list of names, numbers or locations", "Check the staff directory for her extension number.", "staff directory; building directory; online directory"),
  "preview": ("n", "buổi xem trước", "a chance to see something before it is available to the public", "Members are invited to a preview of the new collection.", "sneak preview; preview of; exclusive preview"),
  "booklet": ("n", "tập sách nhỏ", "a small thin book with information", "The welcome booklet explains the company's policies.", "information booklet; welcome booklet; instruction booklet"),
  "utility": ("n", "tiện ích công cộng (điện, nước, gas)", "a service such as electricity, water or gas", "The rent does not include utilities.", "utility bill; utility company; pay the utilities"),
  "boardroom": ("n", "phòng họp hội đồng quản trị", "a room where a company's directors meet", "The directors are meeting in the boardroom.", "in the boardroom; boardroom table; boardroom meeting"),
  "disruption": ("n", "sự gián đoạn", "a problem that stops something from continuing as usual", "We apologize for any disruption caused by the repairs.", "minimize disruption; service disruption; cause disruption"),
  "incur": ("v", "chịu, phát sinh (chi phí)", "to have to pay a cost because of something you did", "Customers who cancel late will incur a fee.", "incur a fee; incur costs; incur charges"),
}

CTX = {g: [] for g in "ABCDE"}
rows = []
for id_, (g, prio, ctx, why, rep) in D.items():
    a, w = audit[id_], words[id_]
    wk = wikt.get(id_)
    dict_ok = "WordNet" if a["wordnet"] == "yes" else ""
    if wk and wk["title"].lower().replace(" ", "").replace("-", "") == w["word"].lower().replace(" ", "").replace("-", ""):
        dict_ok = (dict_ok + " + " if dict_ok else "") + "Wiktionary (" + "/".join(wk["pos"]) + ")"
    decision = {"A": "GIỮ", "B": "GIỮ (đổi mức ưu tiên)", "C": "CHUẨN HÓA", "D": "THAY THẾ", "E": "XEM XÉT"}[g]
    if g == "D":
        rr = reps[rep]
        prio = "core (TSL)"
        why += f" Đề xuất thay bằng '{rep}' (TSL 1.2 hạng {rr['tsl_rank']})."
    rows.append({
        "group": g, "id": id_, "headword": w["word"], "pos": w["pos"], "meaning_vi": w["meaningVi"], "topic": w["topic"], "day": w["day"],
        "origin": a["origin"], "tsl": a["tsl"], "bsl": a["bsl"], "ngsl": a["ngsl"],
        "dictionary_verified": dict_ok or "không (chưa có mục từ riêng)", "toeic_context": ctx,
        "current_priority": "low" if id_ != "entr-e" else "low (lỗi audit, đã sửa → core)", "proposed_priority": prio,
        "decision": decision, "replacement": rep, "explanation": why,
    })

OUT.mkdir(parents=True, exist_ok=True)
with open(OUT / "VOCAB_REVIEW_91.csv", "w", newline="", encoding="utf-8") as f:
    wr = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    wr.writeheader()
    wr.writerows(sorted(rows, key=lambda r: (r["group"], r["day"])))

GROUP_TITLE = {"A": "A. GIỮ NGUYÊN — đề xuất High Priority", "B": "B. GIỮ, ĐẶT MỨC SUPPORTING",
               "C": "C. CHUẨN HÓA HEADWORD", "D": "D. THAY THẾ (cụm cũ giữ lại làm collocation)", "E": "E. CẦN XEM XÉT THÊM"}
md = ["# Rà soát 91 từ chưa xác minh (2026-12-01)", "",
      "Chỉ là **đề xuất**: chưa có thay đổi nào trong dữ liệu. Bảng đầy đủ: [VOCAB_REVIEW_91.csv](VOCAB_REVIEW_91.csv).", "",
      "Cách xác minh từ điển: WordNet (Open English WordNet 2025) và **Wiktionary qua API** (chỉ kiểm tra có mục từ tiếng Anh và tiêu đề từ loại; không lấy định nghĩa). "
      "Cambridge/Oxford chưa tra. Một cụm không có mục từ riêng không có nghĩa là sai, mà là cụm ghép theo nghĩa đen, nên phù hợp làm collocation hơn là headword.", "",
      "| Nhóm | Số từ |", "|---|---:|"]
cnt = Counter(r["group"] for r in rows)
for g in "ABCDE":
    md.append(f"| {GROUP_TITLE[g]} | {cnt[g]} |")
for g in "ABCDE":
    md += ["", f"## {GROUP_TITLE[g]} ({cnt[g]})", "",
           "| Từ | Loại | Nghĩa | TSL/BSL/NGSL | Từ điển | Ngữ cảnh TOEIC | Ưu tiên đề xuất | Giải thích |", "|---|---|---|---|---|---|---|---|"]
    for r in sorted((r for r in rows if r["group"] == g), key=lambda r: r["day"]):
        lists = "/".join(x if r[x.lower()] == "yes" else "–" for x in ("TSL", "BSL", "NGSL"))
        md.append(f"| {r['headword']} | {r['pos']} | {r['meaning_vi']} | {lists} | {r['dictionary_verified']} | {r['toeic_context']} | {r['proposed_priority'] or '(chờ quyết)'} | {r['explanation']} |")

# 59 inflected headwords, checked by sense
INF = {
  "minutes": ("GIỮ, hạ core → high", "Nghĩa 'biên bản họp' khác 'minute' (phút). NGSL và ETS chỉ khớp mặt chữ, phần lớn là nghĩa 'phút', nên không đủ chứng minh nghĩa này là Core."),
  "customs": ("GIỮ, hạ core → high", "'customs' (hải quan) khác 'custom' (phong tục). Bằng chứng NGSL/ETS là theo mặt chữ."),
  "directions": ("GIỮ, hạ core → high", "'directions' (chỉ đường) là nghĩa số nhiều riêng; khớp NGSL 'direction' chỉ theo mặt chữ."),
  "staffing": ("GIỮ, hạ core → high", "Danh từ riêng (bố trí nhân sự); khớp NGSL 'staff' và ETS theo mặt chữ."),
  "amenities": ("CHUẨN HÓA → amenity", "Nghĩa số ít và số nhiều như nhau; TSL ghi lemma 'amenity'. Giữ ghi chú 'thường dùng số nhiều'."),
  "figures": ("CHUẨN HÓA → figure", "'figure' (con số, số liệu) cùng nghĩa; giữ collocation 'sales figures'."),
  "deliverables": ("CHUẨN HÓA → deliverable", "BSL ghi lemma 'deliverable'; nghĩa không đổi, thường dùng số nhiều."),
  "liquids": ("CHUẨN HÓA → liquid", "Cùng nghĩa; 'liquids' chỉ là số nhiều trong quy định an ninh sân bay."),
  "diverted": ("CHUẨN HÓA → divert (v)", "Ví dụ hiện tại là bị động 'was diverted' của động từ; BSL có 'divert'."),
  "grounded": ("XEM XÉT", "Dạng bị động của 'ground' (cấm bay). 'ground' rất đa nghĩa (mặt đất, sân…), cần quyết định headword."),
}
keep_default = "GIỮ", "Dạng này có nghĩa hoặc chức năng riêng (tính từ phân từ, danh từ -ing, hoặc danh từ số nhiều mang nghĩa riêng); khớp danh sách theo lemma là bằng chứng hợp lệ cho mặt chữ."
inf_rows = [r for r in audit.values() if "inflected form" in r["notes"]]
md += ["", "## Kiểm tra 59 headword dạng chia (theo nghĩa và từ loại)", "",
       "| Từ | Loại | Nghĩa trong app | Khớp danh sách | Ưu tiên hiện tại | Đề xuất | Lý do |", "|---|---|---|---|---|---|---|"]
for r in sorted(inf_rows, key=lambda r: r["day"]):
    dec, why = INF.get(r["id"], keep_default)
    md.append(f"| {r['word']} | {r['pos']} | {words[r['id']]['meaningVi']} | {r['notes'].split(' | ')[0]} | {r['priority']} | {dec} | {why} |")
md += ["", "## Lệch nghĩa khác phát hiện khi rà soát", "",
       "- **resume** (n, nghĩa CV) đang khớp TSL 'resume' hạng 1007, là động từ 'tiếp tục'. TSL ghi riêng 'résumé' (CV) ở hạng 26. "
       "Đề xuất: đổi cách ghi headword thành 'résumé' (hoặc ghi chú hai cách viết) để bằng chứng đúng nghĩa; mức ưu tiên vẫn Core."]
(OUT / "VOCAB_REVIEW_91.md").write_text("\n".join(md) + "\n", encoding="utf-8")

# Recommended changes only
ch = ["# Thay đổi đề xuất (CHƯA áp dụng)", "", "Không có thay đổi nào được thực hiện. Mỗi mục cần bạn duyệt.", "",
      "## 1. Thay thế (nhóm D, 22 từ)", "",
      "11 cụm được gộp vào collocations của từ gốc (không mất). 11 từ còn lại (ghi **bỏ khỏi headword**) sẽ không còn là một mục từ riêng nếu bạn duyệt. Từ mới đều có trong TOEIC Service List 1.2 (thứ hạng dưới đây lấy từ TSL_12_stats.csv), "
      "IPA từ CMUdict, ví dụ do dự án tự viết.", "",
      "| Từ cũ | Chuyển cụm cũ vào | Từ mới | Loại | Nghĩa | IPA (CMUdict) | TSL 1.2 | Ví dụ (tự viết) | Collocations |", "|---|---|---|---|---|---|---|---|---|"]
for r in sorted((r for r in rows if r["group"] == "D"), key=lambda r: r["day"]):
    rep = r["replacement"]; pos, vi, en, ex, col = R[rep]; rr = reps[rep]
    target = D[r["id"]][3].split("collocations của ")[1].split("'")[1] if "collocations của" in D[r["id"]][3] else "**bỏ khỏi headword**"
    ch.append(f"| {r['headword']} | {target} | **{rep}** | {pos} | {vi} | {rr['ipa']} | hạng {rr['tsl_rank']}, SFI {rr['sfi']} | {ex} | {col} |")
ch += ["", "## 2. Chuẩn hóa headword", "", "| Từ hiện tại | Đề xuất | Ghi chú |", "|---|---|---|"]
for r in rows:
    if r["group"] == "C":
        rep = r["replacement"]; rr = reps[rep]
        ev = f"TSL 1.2 hạng {rr['tsl_rank']}" if rr["tsl_rank"] else "WordNet"
        ch.append(f"| {r['headword']} | **{rep}** {rr['ipa']} | {r['explanation']} Bằng chứng: {ev}. |")
for k in ("amenities", "figures", "deliverables", "liquids", "diverted"):
    ch.append(f"| {audit[k]['word']} | {INF[k][0].split('→ ')[1]} | {INF[k][1]} |")
ch.append("| resume | résumé (ghi chú: cũng viết resume) | TSL ghi 'résumé' hạng 26 cho nghĩa CV. |")
ch += ["", "## 3. Đổi mức ưu tiên", "",
       "- Nhóm A (10 từ): 9 từ low → high; entrée: core sau khi sửa lỗi mã hóa.",
       "- Nhóm B (51 từ): low → supporting.",
       "- minutes, customs, directions, staffing: core → high (bằng chứng chỉ khớp mặt chữ, khác nghĩa trong app).", "",
       "## 4. Chờ bạn quyết (nhóm E, 5 từ)", ""]
for r in rows:
    if r["group"] == "E":
        ch.append(f"- **{r['headword']}** ({r['pos']}): {r['explanation']}")
ch.append("- **grounded** (adj): " + INF["grounded"][1])
ch += ["", "## 5. Ghi chú từ loại (không đổi headword)", "",
       "- round-trip: danh từ dùng như tính từ (Wiktionary: n/v).",
       "- in-flight, team-building: dạng gạch nối dùng trước danh từ (Wiktionary: 'in flight', 'team building').",
       "- showcase: giữ động từ (Wiktionary có v; WordNet chỉ có n)."]
(OUT / "VOCAB_RECOMMENDED_CHANGES.md").write_text("\n".join(ch) + "\n", encoding="utf-8")

# Quality report: before / after if applied
before_commit = {"core": 591, "high": 597, "supporting": 722, "low": 91}
now = Counter(r["priority"] for r in audit.values())
after = Counter(now)
for r in rows:
    g = r["group"]
    if r["id"] == "entr-e":
        continue
    if g == "A":
        after["low"] -= 1; after["high"] += 1
    elif g == "B":
        after["low"] -= 1; after["supporting"] += 1
    elif g == "C":
        after["low"] -= 1; after["core" if r["proposed_priority"] == "core" else "supporting"] += 1
    elif g == "D":
        after["low"] -= 1; after["core"] += 1
for k in ("minutes", "customs", "directions", "staffing"):
    after[audit[k]["priority"]] -= 1; after["high"] += 1
pct = lambda c, k: f"{c[k]} ({c[k] / 2001 * 100:.1f}%)"
q = ["# Báo cáo chất lượng: trước và sau nếu áp dụng đề xuất", "",
     "| Mức | Audit đầu (commit 71acc6d) | Sau khi sửa lỗi mã hóa | Nếu áp dụng đề xuất |", "|---|---:|---:|---:|"]
for k, lab in (("core", "Core TOEIC"), ("high", "High Priority"), ("supporting", "Supporting"), ("low", "Low / cần xem xét")):
    q.append(f"| {lab} | {pct(before_commit, k)} | {pct(now, k)} | {pct(after, k)} |")
q += ["", "Tổng vẫn là 2.001 headword. Ở nhóm D: 11 cụm gộp vào collocations của từ gốc, 11 từ bị bỏ khỏi danh sách headword, và 22 slot đó chuyển cho từ TSL.", "",
      "## Đọc số liệu này thế nào", "",
      "- Core tăng 19 chủ yếu do 22 từ thay thế đến từ TSL 1.2 (danh sách rút từ corpus tài liệu luyện TOEIC, không phải đề ETS). "
      "Đồng thời 4 từ bị hạ khỏi Core vì bằng chứng chỉ khớp mặt chữ, sai nghĩa. Mục tiêu là đúng nghĩa, không phải tỷ lệ Core.",
      "- 'Supporting' tăng vì 51 từ có thật, hợp ngữ cảnh công sở nhưng không có bằng chứng tần suất: giữ lại để học bổ trợ.",
      "- 5 từ (nhóm E) và 'grounded' cần bạn quyết định, nên vẫn tính ở mức Low.",
      "- Danh sách tần suất không phân biệt nghĩa; mức ưu tiên đề xuất ở đây đã xét nghĩa trong app.", "",
      "## Giới hạn còn lại", "",
      "- Chưa đối chiếu Cambridge/Oxford từng từ.",
      "- Wiktionary là từ điển cộng đồng: dùng để xác nhận từ có tồn tại và từ loại, không dùng làm bằng chứng tần suất.",
      "- 22 từ thay thế chưa có dữ liệu chi tiết (dịch ví dụ, word family…) vì phần đó đang tạm dừng."]
(OUT / "VOCAB_QUALITY_REPORT.md").write_text("\n".join(q) + "\n", encoding="utf-8")
print(dict(cnt), dict(now), dict(after))
