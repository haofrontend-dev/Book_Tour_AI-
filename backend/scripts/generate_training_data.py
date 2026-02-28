#!/usr/bin/env python3
"""
Script để generate training dataset cho DialoGPT
Tạo hàng nghìn cặp câu hỏi-trả lời từ tours.json và policy.json
"""

import json
import random
from pathlib import Path

# Template câu hỏi cho tours
TOUR_QUESTION_TEMPLATES = {
    "price": [
        "Giá tour {title} bao nhiêu?",
        "{title} giá bao nhiêu vậy?",
        "Cho tôi biết giá của {title}",
        "Tour {title} hết bao nhiêu tiền?",
        "Giá vé {title} là bao nhiêu?",
        "Tôi muốn biết giá {title}",
        "Chi phí {title} là bao nhiêu?",
        "{title} giá cả thế nào?",
    ],
    "duration": [
        "{title} mất bao lâu?",
        "Thời gian của {title} là bao nhiêu?",
        "Tour {title} kéo dài bao lâu?",
        "{title} diễn ra trong bao lâu?",
        "Lịch trình {title} bao nhiêu ngày?",
    ],
    "description": [
        "Giới thiệu về {title}",
        "Cho tôi biết thông tin {title}",
        "{title} có gì đặc biệt?",
        "Nội dung {title} như thế nào?",
        "Tôi muốn tìm hiểu về {title}",
        "{title} gồm những gì?",
    ],
    "includes": [
        "{title} bao gồm những gì?",
        "Tour {title} có gì trong gói?",
        "Giá {title} đã bao gồm gì?",
        "{title} được hưởng những dịch vụ gì?",
    ],
    "itinerary": [
        "Lịch trình {title} như thế nào?",
        "{title} có những điểm tham quan nào?",
        "Chi tiết lịch trình {title}",
        "{title} đi những đâu?",
    ],
    "general": [
        "Tôi muốn đặt {title}",
        "Cho tôi xem {title}",
        "Có tour nào tương tự {title}?",
    ]
}

# Template câu hỏi cho FAQ
FAQ_VARIATIONS = [
    "",  # Original question
    "Cho tôi hỏi, {q}",
    "Tôi muốn biết {q}",
    "{q} ạ",
    "Bạn có thể cho biết {q}",
]

# Template greeting/chit-chat
CHITCHAT_QA = [
    ("Xin chào", "Xin chào! Tôi là trợ lý tư vấn tour du lịch Nha Trang. Tôi có thể giúp gì cho bạn?"),
    ("Hi", "Chào bạn! Bạn muốn tìm hiểu về tour du lịch nào ở Nha Trang?"),
    ("Hello", "Hello! Chào mừng bạn đến với dịch vụ tư vấn tour Nha Trang. Tôi có thể hỗ trợ gì được không?"),
    ("Chào bạn", "Chào bạn! Rất vui được hỗ trợ bạn. Bạn quan tâm đến tour nào?"),
    ("Bạn là ai?", "Tôi là trợ lý ảo chuyên tư vấn tour du lịch Nha Trang. Tôi có thể giúp bạn tìm tour phù hợp nhé!"),
    ("Bạn có thể giúp gì?", "Tôi có thể tư vấn về các tour du lịch Nha Trang, giá vé, lịch trình, chính sách đặt tour và hủy tour."),
    ("Cảm ơn", "Rất vui được hỗ trợ bạn! Chúc bạn có chuyến đi vui vẻ!"),
    ("Thanks", "You're welcome! Chúc bạn có trải nghiệm tuyệt vời tại Nha Trang!"),
    ("Tạm biệt", "Tạm biệt! Hẹn gặp lại bạn. Chúc bạn một ngày tốt lành!"),
]

def load_data():
    """Load tours and policy data"""
    with open("../data/tours.json", "r", encoding="utf-8") as f:
        tours = json.load(f)
    with open("../data/policy.json", "r", encoding="utf-8") as f:
        policy = json.load(f)
    return tours, policy

def generate_tour_qa(tours):
    """Generate Q&A pairs from tours data"""
    qa_pairs = []
    
    for tour in tours:
        title = tour["title"]
        
        # Price questions
        for template in TOUR_QUESTION_TEMPLATES["price"]:
            question = template.format(title=title)
            if tour.get("old_price"):
                answer = f"{title} hiện đang có giá ưu đãi {tour['price']:,}đ (giá gốc {tour['old_price']:,}đ)."
            else:
                answer = f"Giá {title} là {tour['price']:,}đ."
            qa_pairs.append({"question": question, "answer": answer})
        
        # Duration questions
        for template in TOUR_QUESTION_TEMPLATES["duration"]:
            question = template.format(title=title)
            answer = f"{title} có thời gian {tour['duration']}."
            qa_pairs.append({"question": question, "answer": answer})
        
        # Description questions
        for template in TOUR_QUESTION_TEMPLATES["description"]:
            question = template.format(title=title)
            answer = f"{title}: {tour['description']}"
            qa_pairs.append({"question": question, "answer": answer})
        
        # Includes questions
        for template in TOUR_QUESTION_TEMPLATES["includes"]:
            question = template.format(title=title)
            includes_text = ", ".join(tour["includes"])
            answer = f"{title} bao gồm: {includes_text}."
            qa_pairs.append({"question": question, "answer": answer})
        
        # Itinerary questions (if available)
        if tour["itinerary"]:
            for template in TOUR_QUESTION_TEMPLATES["itinerary"]:
                question = template.format(title=title)
                itinerary_text = "\n".join(tour["itinerary"])
                answer = f"Lịch trình {title}:\n{itinerary_text}"
                qa_pairs.append({"question": question, "answer": answer})
        
        # General tour info
        for template in TOUR_QUESTION_TEMPLATES["general"]:
            question = template.format(title=title)
            answer = f"{title}\nGiá: {tour['price']:,}đ\nThời gian: {tour['duration']}\n{tour['description']}"
            qa_pairs.append({"question": question, "answer": answer})
    
    return qa_pairs

def generate_policy_qa(policy):
    """Generate Q&A pairs from policy data"""
    qa_pairs = []
    
    # FAQ variations
    for faq in policy["faq"]:
        original_q = faq["question"]
        answer = faq["answer"]
        
        for variation in FAQ_VARIATIONS:
            if variation == "":
                question = original_q
            else:
                # Lowercase first char for embedding in template
                q_lower = original_q[0].lower() + original_q[1:]
                question = variation.format(q=q_lower)
            qa_pairs.append({"question": question, "answer": answer})
    
    # Cancellation policy
    cancellation_templates = [
        "Chính sách hủy tour như thế nào?",
        "Hủy tour có được hoàn tiền không?",
        "Nếu tôi hủy tour thì sao?",
        "Điều kiện hủy tour",
        "Quy định về việc hủy tour",
    ]
    cancellation_answer = "Chính sách hủy tour:\n" + "\n".join(policy["policy"]["cancellation"])
    for question in cancellation_templates:
        qa_pairs.append({"question": question, "answer": cancellation_answer})
    
    # Payment policy
    payment_templates = [
        "Tôi có thể thanh toán bằng cách nào?",
        "Phương thức thanh toán",
        "Thanh toán như thế nào?",
        "Có thể thanh toán bằng thẻ không?",
        "Các hình thức thanh toán",
    ]
    payment_answer = "Chúng tôi hỗ trợ các phương thức thanh toán:\n" + "\n".join(policy["policy"]["payment"])
    for question in payment_templates:
        qa_pairs.append({"question": question, "answer": payment_answer})
    
    # Contact info
    contact_templates = [
        "Thông tin liên hệ",
        "Số hotline của các bạn",
        "Tôi muốn liên hệ",
        "Địa chỉ công ty",
        "Email liên hệ",
        "Số điện thoại tư vấn",
    ]
    contact = policy["contact"]
    contact_answer = f"Thông tin liên hệ:\n- Hotline: {contact['hotline']}\n- Zalo: {contact['zalo']}\n- Email: {contact['email']}\n- Địa chỉ: {contact['address']}"
    for question in contact_templates:
        qa_pairs.append({"question": question, "answer": contact_answer})
    
    return qa_pairs

def generate_cross_tour_qa(tours):
    """Generate comparison and general tour questions"""
    qa_pairs = []
    
    # Price range questions
    prices = [tour["price"] for tour in tours]
    min_price = min(prices)
    max_price = max(prices)
    
    cheap_tours = [t for t in tours if t["price"] <= 600000]
    vip_tours = [t for t in tours if t["price"] >= 1000000]
    
    price_range_questions = [
        "Tour rẻ nhất giá bao nhiêu?",
        "Có tour nào giá dưới 600k không?",
        "Tour nào đắt nhất?",
        "Giá tour dao động từ bao nhiêu đến bao nhiêu?",
    ]
    
    qa_pairs.append({
        "question": "Tour rẻ nhất giá bao nhiêu?",
        "answer": f"Tour rẻ nhất của chúng tôi có giá {min_price:,}đ."
    })
    
    qa_pairs.append({
        "question": "Có tour nào giá dưới 600k không?",
        "answer": f"Có, chúng tôi có {len(cheap_tours)} tour giá dưới 600k: " + ", ".join([t["title"] for t in cheap_tours[:3]]) + "."
    })
    
    qa_pairs.append({
        "question": "Tour VIP cao cấp nào?",
        "answer": "Các tour VIP cao cấp: " + ", ".join([f"{t['title']} ({t['price']:,}đ)" for t in vip_tours])
    })
    
    # Category questions
    qa_pairs.append({
        "question": "Có tour đảo nào không?",
        "answer": "Có, chúng tôi có Tour 3 Đảo VIP, Tour Điệp Sơn và nhiều tour khám phá đảo khác."
    })
    
    qa_pairs.append({
        "question": "Tour nào có lặn ngắm san hô?",
        "answer": "Tour 3 Đảo VIP: Hòn Mun - Làng Chài - Hòn Tằm có hoạt động lặn ngắm san hô tại Hòn Mun."
    })
    
    qa_pairs.append({
        "question": "Tour nào phù hợp cho gia đình?",
        "answer": "VinWonders Nha Trang trọn gói rất phù hợp cho gia đình với nhiều trò chơi cho mọi lứa tuổi."
    })
    
    return qa_pairs

def save_dataset(qa_pairs, output_file):
    """Save dataset in multiple formats"""
    # Format 1: JSON lines (for DialoGPT)
    jsonl_file = output_file.replace(".json", ".jsonl")
    with open(jsonl_file, "w", encoding="utf-8") as f:
        for qa in qa_pairs:
            f.write(json.dumps(qa, ensure_ascii=False) + "\n")
    
    # Format 2: Conversational format for DialoGPT
    conversations = []
    for qa in qa_pairs:
        conversations.append({
            "messages": [
                {"role": "user", "content": qa["question"]},
                {"role": "assistant", "content": qa["answer"]}
            ]
        })
    
    conv_file = output_file.replace(".json", "_conversations.json")
    with open(conv_file, "w", encoding="utf-8") as f:
        json.dump(conversations, f, ensure_ascii=False, indent=2)
    
    # Format 3: Simple Q&A JSON
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(qa_pairs, f, ensure_ascii=False, indent=2)
    
    print(f"✅ Đã tạo {len(qa_pairs)} cặp Q&A")
    print(f"📁 Saved to:")
    print(f"   - {output_file} (JSON)")
    print(f"   - {jsonl_file} (JSONL)")
    print(f"   - {conv_file} (Conversations)")

def main():
    print("🚀 Bắt đầu tạo training dataset...")
    
    # Load data
    tours, policy = load_data()
    print(f"📊 Loaded {len(tours)} tours and policy data")
    
    # Generate Q&A pairs
    all_qa = []
    
    # 1. Chit-chat
    all_qa.extend([{"question": q, "answer": a} for q, a in CHITCHAT_QA])
    print(f"✅ Generated {len(CHITCHAT_QA)} chit-chat pairs")
    
    # 2. Tour Q&A
    tour_qa = generate_tour_qa(tours)
    all_qa.extend(tour_qa)
    print(f"✅ Generated {len(tour_qa)} tour Q&A pairs")
    
    # 3. Policy Q&A
    policy_qa = generate_policy_qa(policy)
    all_qa.extend(policy_qa)
    print(f"✅ Generated {len(policy_qa)} policy Q&A pairs")
    
    # 4. Cross-tour Q&A
    cross_qa = generate_cross_tour_qa(tours)
    all_qa.extend(cross_qa)
    print(f"✅ Generated {len(cross_qa)} cross-tour Q&A pairs")
    
    # Shuffle to mix different types
    random.shuffle(all_qa)
    
    # Save
    output_dir = Path("../data/training")
    output_dir.mkdir(exist_ok=True)
    output_file = output_dir / "dialogpt_training_data.json"
    
    save_dataset(all_qa, str(output_file))
    
    print(f"\n🎉 HOÀN THÀNH! Tổng cộng {len(all_qa)} training samples")

if __name__ == "__main__":
    main()
