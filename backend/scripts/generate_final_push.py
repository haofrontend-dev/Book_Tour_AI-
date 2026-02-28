#!/usr/bin/env python3
"""
Final push: Generate multi-turn conversations and situational dialogs
to reach 1000+ samples
"""

import json
import random

# Multi-turn conversation patterns
MULTI_TURN = []

# Pattern 1: Price inquiry → Details → Booking
contexts = [
    ("Tour 3 Đảo giá bao nhiêu?", "Tour 3 Đảo VIP giá 650,000đ (ưu đãi từ 850,000đ)."),
    ("Lịch trình như thế nào?", "Lịch trình: 08:00 đón khách → 09:00 Hòn Mun (lặn) → 11:30 ăn trưa Làng Chài → 13:30 tắm bùn Hòn Tằm → 16:00 kết thúc."),
    ("Có bao gồm ăn trưa không?", "Có ạ! Bao gồm ăn trưa thực đơn hải sản tại Làng Chài."),
    ("Tôi muốn đặt cho 2 người ngày mai", "Tuyệt vời! Cho tôi xin tên, số điện thoại và địa chỉ đón để xác nhận booking nhé."),
]

for q, a in contexts:
    MULTI_TURN.append({"question": q, "answer": a})

# Pattern 2: Recommendation flow
recommendation_flows = [
    ("Tôi muốn đi biển", "Bạn thích lặn ngắm san hô hay chỉ tắm biển thôi?"),
    ("Thích lặn ngắm san hô", "Vậy Tour 3 Đảo VIP sẽ phù hợp! Có lặn tại Hòn Mun - khu bảo tồn biển đẹp nhất Nha Trang."),
    ("Không biết bơi có được không?", "Được ạ! Chúng tôi cung cấp áo phao đầy đủ và hướng dẫn viên hỗ trợ tận tình."),
]

for q, a in recommendation_flows:
    MULTI_TURN.append({"question": q, "answer": a})

# Pattern 3: Budget-based recommendation
budget_flows = [
    ("Tôi có budget 500k", "Với 500k, bạn có thể chọn. Tuy nhiên tour rẻ nhất là Tour Hang Rái 550k. Bạn có thể tăng thêm 50k được không?"),
    ("Được, 550k cũng ok", "Tuyệt! Tour Hang Rái - Vĩnh Hy - Vườn Nho rất đáng đi. Khám phá cung đường biển đẹp nhất Việt Nam."),
    ("Tour này có gì?", "Tour bao gồm: Đồng cừu Suối Tiên, vịnh Vĩnh Hy, Hang Rái, Vườn Nho Ninh Thuận. Ăn trưa + xe đưa đón."),
]

for q, a in budget_flows:
    MULTI_TURN.append({"question": q, "answer": a})

# Generate variations of common questions with different phrasings
variations = []

base_patterns = [
    ("tour biển", "Tour biển đảo chúng tôi có Tour 3 Đảo VIP và Tour Điệp Sơn. Bạn thích tour nào?"),
    ("tour 1 ngày", "Tour 1 ngày có Tour 3 Đảo, Hang Rái, Điệp Sơn. Giá từ 550-650k."),
    ("tour buổi chiều", "Du thuyền Emperor Cruises khởi hành 17h, ngắm hoàng hôn + ăn tối tôm hùm."),
    ("tour nửa ngày", "VinWonders không giới hạn thời gian, bạn có thể đi nửa ngày hoặc cả ngày tùy thích."),
]

prefixes = ["", "Cho tôi hỏi ", "Mình muốn biết ", "Có ", "Bạn có "]
suffixes = ["", " không?", " không bạn?", " được không?"]

for base_q, answer in base_patterns:
    for prefix in prefixes:
        for suffix in suffixes:
            if prefix == "" and suffix == "":
                continue
            question = f"{prefix}{base_q}{suffix}"
            variations.append({"question": question.strip(), "answer": answer})

MULTI_TURN.extend(variations[:200])  # Add 200 variations

# Situational questions
SITUATIONAL = [
    # Last minute bookings
    {"question": "Hôm nay còn tour không?", "answer": "Vui lòng cho biết bạn muốn tour nào và số lượng người để tôi kiểm tra chỗ trống."},
    {"question": "Tour ngay bây giờ", "answer": "Các tour thường khởi hành buổi sáng. Bạn có thể đặt cho ngày mai hoặc chọn VinWonders (đi bất cứ lúc nào)."},
    
    # Special occasions
    {"question": "Tour sinh nhật", "answer": "Tuyệt vời! Du thuyền Emperor rất phù hợp để tổ chức sinh nhật lãng mạn. Có thể order bánh sinh nhật riêng."},
    {"question": "Tour trăng mật", "answer": "Emperor Cruise hoặc Tour 3 Đảo VIP đều lý tưởng cho honeymoon. Lãng mạn và riêng tư."},
    {"question": "Đi tour với bạn gái", "answer": "Du thuyền Emperor Cruises hoặc Tour 3 Đảo VIP sẽ tạo kỷ niệm đẹp cho cả hai!"},
    
    # Accessibility
    {"question": "Xe lăn có đi tour được không?", "answer": "VinWonders có thể di chuyển xe lăn. Các tour đảo có nhiều cầu thang nên khó khăn. Vui lòng liên hệ trước để hỗ trợ tốt nhất."},
    
    # Language
    {"question": "Hướng dẫn viên nói tiếng Anh không?", "answer": "Có ạ! Chúng tôi có HDV tiếng Anh cho tour quốc tế. Vui lòng yêu cầu khi đặt."},
    
    # Lost & Found
    {"question": "Tôi bị mất đồ trên tour", "answer": "Vui lòng liên hệ hotline 1900 6868 ngay. Chúng tôi sẽ kiểm tra với hướng dẫn viên và tài xế."},
    
    # Complaints
    {"question": "Tôi muốn khiếu nại", "answer": "Chúng tôi rất tiếc vì trải nghiệm chưa tốt. Vui lòng liên hệ hotline 1900 6868 hoặc email support@nhatrangtour.vn để được hỗ trợ."},
    
    # Vouchers/Promotions
    {"question": "Có mã giảm giá không?", "answer": "Hiện chúng tôi có ưu đãi giảm giá trực tiếp cho một số tour. Vui lòng Inbox hoặc gọi hotline để nhận mã."},
    {"question": "Có khuyến mãi gì không?", "answer": "Có ạ! Tour 3 Đảo VIP đang giảm từ 850k xuống 650k. Du thuyền Emperor giảm từ 1.5tr xuống 1.25tr."},
]

MULTI_TURN.extend(SITUATIONAL)

# Regional variations (miền Nam, miền Bắc, miền Trung)
REGIONAL_VARIATIONS = [
    {"question": "Mấy giờ đón?", "answer": "Tùy tour. Tour 3 Đảo đón 8h, Hang Rái đón 7h30, Emperor đón 17h. Chi tiết sẽ có trong email xác nhận."},
    {"question": "Đi mấy người được?", "answer": "Có thể đi 1 người hoặc nhóm. Nhóm từ 10 người có giảm giá."},
    {"question": "Tính tiền sao?", "answer": "Người lớn tính full giá. Trẻ em dưới 1m free, 1m-1m3 tính 70%, trên 1m3 tính full."},
]

MULTI_TURN.extend(REGIONAL_VARIATIONS)

# Incomplete sentences (như người dùng thật)
INCOMPLETE = [
    {"question": "Tour ba đảo", "answer": "Bạn muốn biết thông tin gì về Tour 3 Đảo? Giá cả, lịch trình hay muốn đặt ngay?"},
    {"question": "Vinwonders", "answer": "VinWonders Nha Trang giá 800k bao gồm cáp treo. Bạn cần thêm thông tin gì?"},
    {"question": "Giá", "answer": "Bạn hỏi giá tour nào ạ? Chúng tôi có nhiều tour từ 550k-1.25tr."},
    {"question": "Đặt", "answer": "Bạn muốn đặt tour nào? Cho tôi biết tour, ngày đi và số người nhé."},
]

MULTI_TURN.extend(INCOMPLETE)

# Load current final data
with open("../data/training/dialogpt_training_final.json", "r", encoding="utf-8") as f:
    current_data = json.load(f)

# Merge and shuffle
final_data = current_data + MULTI_TURN
random.shuffle(final_data)

# Remove exact duplicates
seen = set()
unique_data = []
for item in final_data:
    key = f"{item['question'].lower().strip()}||{item['answer'].lower().strip()}"
    if key not in seen:
        seen.add(key)
        unique_data.append(item)

# Save final
final_file = "../data/training/dialogpt_training_final.json"
jsonl_file = final_file.replace(".json", ".jsonl")

with open(final_file, "w", encoding="utf-8") as f:
    json.dump(unique_data, f, ensure_ascii=False, indent=2)

with open(jsonl_file, "w", encoding="utf-8") as f:
    for item in unique_data:
        f.write(json.dumps(item, ensure_ascii=False) + "\n")

print(f"🎉 FINAL DATASET COMPLETE!")
print(f"📊 Total samples: {len(unique_data)}")
print(f"📁 Saved to:")
print(f"   - {final_file}")
print(f"   - {jsonl_file}")

# Print statistics
questions = [item['question'] for item in unique_data]
avg_q_length = sum(len(q) for q in questions) / len(questions)
print(f"\n📈 Statistics:")
print(f"   - Total Q&A pairs: {len(unique_data)}")
print(f"   - Average question length: {avg_q_length:.1f} characters")
print(f"   - Unique questions: {len(set(questions))}")
