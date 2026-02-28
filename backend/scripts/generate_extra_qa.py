#!/usr/bin/env python3
"""
Generate additional conversational patterns and edge cases
để đạt 1000+ training samples
"""

import json
import random

# Load existing tours for reference
with open("../data/tours.json", "r", encoding="utf-8") as f:
    tours = json.load(f)

# Additional conversational patterns
EXTRA_QA = []

# ===== 1. COMPARATIVE QUESTIONS =====
tour_pairs = [
    (tours[0], tours[2]),  # Tour 3 Đảo vs Hang Rái
    (tours[1], tours[3]),  # VinWonders vs Emperor
    (tours[0], tours[4]),  # Tour 3 Đảo vs Điệp Sơn
]

for t1, t2 in tour_pairs:
    EXTRA_QA.extend([
        {
            "question": f"So sánh {t1['title']} và {t2['title']}",
            "answer": f"{t1['title']} giá {t1['price']:,}đ, thời gian {t1['duration']}. {t2['title']} giá {t2['price']:,}đ, thời gian {t2['duration']}. Bạn thích tour nào hơn?"
        },
        {
            "question": f"{t1['title']} hay {t2['title']} tốt hơn?",
            "answer": f"Tùy vào sở thích của bạn. {t1['title']} ({t1['price']:,}đ) thích hợp nếu bạn thích {t1['description'][:50]}... Còn {t2['title']} ({t2['price']:,}đ) phù hợp nếu bạn muốn {t2['description'][:50]}..."
        },
        {
            "question": f"Nên chọn {t1['title']} hay {t2['title']}?",
            "answer": f"Cả hai đều tuyệt vời! {t1['title']} có giá {t1['price']:,}đ, còn {t2['title']} giá {t2['price']:,}đ. Bạn thích hoạt động gì để tôi tư vấn phù hợp?"
        }
    ])

# ===== 2. BOOKING QUESTIONS =====
EXTRA_QA.extend([
    {"question": "Tôi muốn đặt tour cho 4 người", "answer": "Tuyệt vời! Bạn muốn đặt tour nào? Chúng tôi có Tour 3 Đảo, VinWonders, Hang Rái và nhiều tour khác."},
    {"question": "Đặt tour cho ngày mai được không?", "answer": "Được ạ! Vui lòng cho biết bạn muốn đặt tour nào và số lượng người để tôi kiểm tra chỗ."},
    {"question": "Làm sao để book tour?", "answer": "Bạn có thể đặt tour trực tiếp trên website, gọi hotline 1900 6868 hoặc nhắn tin Zalo 098 123 4567."},
    {"question": "Đặt tour qua điện thoại được không?", "answer": "Được ạ! Bạn gọi hotline 1900 6868, nhân viên sẽ tư vấn và hỗ trợ đặt tour ngay."},
    {"question": "Có cần đặt trước không?", "answer": "Nên đặt trước để đảm bảo chỗ, đặc biệt vào cuối tuần và lễ. Bạn quan tâm tour nào?"},
    {"question": "Đặt tour bao lâu trước?", "answer": "Khuyến nghị đặt trước ít nhất 1-2 ngày. Tour hot như Tour 3 Đảo, Emperor Cruise nên đặt trước 3-5 ngày."},
    {"question": "Cần cọc trước không?", "answer": "Nếu thanh toán tiền mặt khi đón, cần cọc trước 30-50% giá tour. Chuyển khoản hoặc thẻ thì thanh toán full ngay."},
])

# ===== 3. CHILD/GROUP PRICING =====
EXTRA_QA.extend([
    {"question": "Trẻ em 5 tuổi tính vé không?", "answer": "Trẻ em dưới 1m miễn phí. Từ 1m-1m3 tính 70% vé. Trên 1m3 tính vé người lớn."},
    {"question": "Bé 3 tuổi cao 95cm có mất tiền không?", "answer": "Trẻ em dưới 1m (100cm) miễn phí vé ạ. Bé của bạn không mất tiền."},
    {"question": "Nhóm 10 người có giảm giá không?", "answer": "Có ạ! Nhóm từ 10 người trở lên được giảm 5-10% tùy tour. Vui lòng liên hệ hotline để được báo giá tốt nhất."},
    {"question": "Đi đông người có rẻ hơn không?", "answer": "Có ạ! Nhóm từ 10 người trở lên có giá ưu đãi. Liên hệ 1900 6868 để được tư vấn."},
])

# ===== 4. WEATHER/SEASON QUESTIONS =====
EXTRA_QA.extend([
    {"question": "Mưa có đi tour được không?", "answer": "Tùy tour và mức độ mưa. Tour biển đảo có thể hoãn nếu mưa to/sóng lớn để đảm bảo an toàn. Chúng tôi sẽ hỗ trợ đổi ngày miễn phí."},
    {"question": "Thời tiết xấu thì sao?", "answer": "Nếu thời tiết xấu ảnh hưởng an toàn, chúng tôi sẽ thông báo và hỗ trợ đổi ngày hoặc hoàn tiền 100%."},
    {"question": "Tháng mấy đi Nha Trang đẹp nhất?", "answer": "Tháng 3-9 là mùa đẹp nhất ở Nha Trang. Nắng ấm, biển êm. Tuy nhiên tour vẫn hoạt động cả năm."},
    {"question": "Mùa mưa có đi tour được không?", "answer": "Được ạ! Mùa mưa (10-2) vẫn có nhiều ngày đẹp. Các tour trong nhà như VinWonders không bị ảnh hưởng."},
])

# ===== 5. WHAT TO BRING =====
EXTRA_QA.extend([
    {"question": "Cần mang gì khi đi tour?", "answer": "Nên mang: Giấy tờ tùy thân, kem chống nắng, mũ/nón, đồ bơi, thuốc cá nhân (nếu có), tiền mặt dự phòng."},
    {"question": "Tour có cho thuê đồ bơi không?", "answer": "Một số tour như Hòn Tằm có cho thuê. Tuy nhiên khuyến nghị bạn mang đồ bơi riêng để tiện và sạch sẽ hơn."},
    {"question": "Có cần mang đồ ăn không?", "answer": "Không cần ạ, tour đã bao gồm bữa ăn. Bạn chỉ cần mang nước uống thêm nếu muốn."},
])

# ===== 6. TRANSPORTATION =====
EXTRA_QA.extend([
    {"question": "Có đưa đón tại khách sạn không?", "answer": "Có ạ! Chúng tôi đưa đón miễn phí tại các khách sạn khu vực trung tâm Nha Trang."},
    {"question": "Đón ở đâu?", "answer": "Đón tại khách sạn/địa chỉ của bạn trong khu vực trung tâm TP. Ngoài khu vực trung tâm có thể phát sinh phí đưa đón."},
    {"question": "Tôi ở xa trung tâm có đón được không?", "answer": "Được ạ, nhưng có thể phát sinh phí đưa đón thêm. Vui lòng cho biết địa chỉ để tôi check."},
    {"question": "Xe đưa đón loại gì?", "answer": "Xe 16-45 chỗ tùy số lượng khách, có điều hòa, đời mới, đảm bảo an toàn."},
])

# ===== 7. FOOD/DIETARY =====
EXTRA_QA.extend([
    {"question": "Ăn chay có được không?", "answer": "Được ạ! Vui lòng thông báo trước khi đặt tour để chúng tôi chuẩn bị suất ăn chay riêng."},
    {"question": "Tôi dị ứng hải sản", "answer": "Vui lòng thông báo trước để chúng tôi chuẩn bị thực đơn thay thế phù hợp với bạn."},
    {"question": "Bữa ăn có ngon không?", "answer": "Chúng tôi phục vụ thực đơn hải sản tươi ngon, phù hợp khẩu vị đa số du khách. Nếu có yêu cầu đặc biệt vui lòng báo trước."},
])

# ===== 8. SPECIAL REQUIREMENTS =====
EXTRA_QA.extend([
    {"question": "Người già đi tour có vất vả không?", "answer": "Tùy tour. VinWonders, Du thuyền Emperor phù hợp mọi lứa tuổi. Tour đảo có leo cầu thang/đi bộ nên cần sức khỏe khá."},
    {"question": "Phụ nữ có thai có đi được không?", "answer": "Khuyến nghị tham khảo bác sĩ trước. Một số tour như VinWonders ổn, nhưng tour biển đảo không khuyến khích."},
    {"question": "Tôi không biết bơi có sao không?", "answer": "Không sao ạ! Chúng tôi cung cấp áo phao đầy đủ. Lặn ngắm san hô cũng có hướng dẫn viên hỗ trợ."},
])

# ===== 9. AFTER BOOKING =====
EXTRA_QA.extend([
    {"question": "Đã đặt tour rồi nhận thông tin ở đâu?", "answer": "Chúng tôi sẽ gửi email/SMS xác nhận kèm thông tin chi tiết (giờ đón, điểm tập trung, số hotline HDV)."},
    {"question": "Làm sao biết đã đặt thành công?", "answer": "Bạn sẽ nhận email/SMS xác nhận đặt tour thành công kèm mã booking trong vòng 30 phút."},
    {"question": "Tôi chưa nhận được xác nhận?", "answer": "Vui lòng kiểm tra hộp thư spam hoặc liên hệ hotline 1900 6868 để được hỗ trợ ngay."},
])

# ===== 10. REVIEW/RECOMMENDATION =====
EXTRA_QA.extend([
    {"question": "Tour nào hot nhất?", "answer": "Tour 3 Đảo VIP và VinWonders là 2 tour được đặt nhiều nhất. Bạn thích biển đảo hay công viên giải trí?"},
    {"question": "Tour nào đáng đi nhất?", "answer": "Tùy sở thích! Thích khám phá thiên nhiên chọn Tour 3 Đảo/Hang Rái. Thích vui chơi chọn VinWonders. Thích sang trọng chọn Emperor Cruise."},
    {"question": "Đi Nha Trang nên chọn tour gì?", "answer": "Nên trải nghiệm Tour 3 Đảo (lặn, hải sản) và VinWonders (giải trí). 2 tour này đại diện cho tinh hoa Nha Trang."},
    {"question": "Tour cho couple", "answer": "Du thuyền Emperor Cruises rất lãng mạn cho cặp đôi. Ngắm hoàng hôn, ăn tối tôm hùm trên du thuyền 5 sao."},
    {"question": "Tour cho gia đình có trẻ nhỏ", "answer": "VinWonders Nha Trang phù hợp nhất! Nhiều trò chơi cho trẻ em, an toàn, tiện nghi."},
])

# ===== 11. MISC =====
EXTRA_QA.extend([
    {"question": "Có tour tự túc không?", "answer": "Chúng tôi cung cấp tour trọn gói. Nếu bạn muốn tự do, có thể mua vé riêng VinWonders hoặc thuê xe tự đi."},
    {"question": "Có tour riêng không?", "answer": "Có ạ! Tour private cho nhóm riêng. Giá sẽ cao hơn tour ghép. Liên hệ 1900 6868 để báo giá."},
    {"question": "Tour ghép hay tour riêng?", "answer": "Tour ghép (group tour) giá rẻ hơn, đi chung với khách khác. Tour riêng thoải mái hơn nhưng giá cao hơn."},
])

# ===== 12. EDGE CASES & COMMON TYPOS =====
EXTRA_QA.extend([
    {"question": "tour 3 dao gia bn", "answer": "Tour 3 Đảo VIP hiện có giá ưu đãi 650,000đ (giá gốc 850,000đ)."},
    {"question": "vinwonder giá thê nào", "answer": "VinWonders Nha Trang trọn gói (bao gồm cáp treo) giá 800,000đ."},
    {"question": "co tour nao re ko", "answer": "Tour rẻ nhất của chúng tôi là Tour Hang Rái - Vĩnh Hy - Vườn Nho giá 550,000đ."},
    {"question": "dat tour", "answer": "Bạn muốn đặt tour nào? Chúng tôi có Tour 3 Đảo, VinWonders, Hang Rái, Emperor Cruise, Điệp Sơn..."},
])

# ===== 13. SPECIFIC LOCATION QUESTIONS =====
for tour in tours:
    if "Hòn Mun" in tour['title']:
        EXTRA_QA.append({
            "question": "Tour nào có lặn Hòn Mun?",
            "answer": f"{tour['title']} có hoạt động lặn ngắm san hô tại Hòn Mun. Giá {tour['price']:,}đ."
        })
    
    if "VinWonders" in tour['title']:
        EXTRA_QA.extend([
            {"question": "VinWonders có gì?", "answer": "VinWonders có 6 phân khu với hàng trăm trò chơi: Thế Giới Nước, Thế Giới Phiêu Lưu, Công Viên Nước..."},
            {"question": "Cáp treo VinWonders có đẹp không?", "answer": "Rất đẹp! Cáp treo dài 3.3km, ngắm toàn cảnh vịnh Nha Trang từ trên cao."},
        ])
    
    if "Emperor" in tour['title']:
        EXTRA_QA.extend([
            {"question": "Du thuyền Emperor có sang không?", "answer": "Rất sang trọng! Du thuyền 5 sao với nội thất gỗ quý, phục vụ cocktail và bữa tối tôm hùm."},
            {"question": "Emperor Cruise có live nhạc không?", "answer": "Có ạ! Có ban nhạc sống biểu diễn trong suốt bữa tối."},
        ])

# Save
output_file = "../data/training/extra_conversational_qa.json"
with open(output_file, "w", encoding="utf-8") as f:
    json.dump(EXTRA_QA, f, ensure_ascii=False, indent=2)

print(f"✅ Generated {len(EXTRA_QA)} additional Q&A pairs")
print(f"📁 Saved to {output_file}")

# Merge with augmented data
with open("../data/training/dialogpt_training_augmented.json", "r", encoding="utf-8") as f:
    augmented = json.load(f)

final_data = augmented + EXTRA_QA
random.shuffle(final_data)

final_file = "../data/training/dialogpt_training_final.json"
jsonl_file = final_file.replace(".json", ".jsonl")

with open(final_file, "w", encoding="utf-8") as f:
    json.dump(final_data, f, ensure_ascii=False, indent=2)

with open(jsonl_file, "w", encoding="utf-8") as f:
    for item in final_data:
        f.write(json.dumps(item, ensure_ascii=False) + "\n")

print(f"\n🎉 FINAL DATASET: {len(final_data)} training samples")
print(f"📁 Saved to:")
print(f"   - {final_file}")
print(f"   - {jsonl_file}")
