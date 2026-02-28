import json
import os
import torch
import logging
from sentence_transformers import SentenceTransformer, util
from transformers import AutoTokenizer, AutoModelForCausalLM

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class LLMService:
    def __init__(self, use_dialogpt=False, dialogpt_model_path=None):
        # Retrieval model (keeping existing)
        self.embedding_model_name = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
        self.embedding_model = None
        
        # Generative model (new - DialoGPT)
        self.use_dialogpt = use_dialogpt
        self.dialogpt_model = None
        self.dialogpt_tokenizer = None
        self.dialogpt_model_path = dialogpt_model_path or "models/dialogpt-nhatrang-tour/final_model"
        
        # Data
        self.tours_data = []
        self.policy_data = []
        self.embeddings = {}
        
        # Load data first
        self._load_data()
        
        # Load models
        self._load_embedding_model()
        if self.use_dialogpt:
            self._load_dialogpt_model()
        
        # Index data for retrieval
        self._index_data()

    def _load_data(self):
        try:
            with open("data/tours.json", "r", encoding="utf-8") as f:
                self.tours_data = json.load(f)
            with open("data/policy.json", "r", encoding="utf-8") as f:
                self.policy_data = json.load(f)
            logger.info("Data loaded: Tours and Policy.")
        except Exception as e:
            logger.error(f"Error loading data: {e}")
            self.tours_data = []
            self.policy_data = {}

    def _load_embedding_model(self):
        """Load sentence transformer for retrieval"""
        try:
            logger.info(f"Loading embedding model {self.embedding_model_name}...")
            device = "cuda" if torch.cuda.is_available() else "cpu"
            self.embedding_model = SentenceTransformer(self.embedding_model_name, device=device)
            logger.info("Embedding model loaded successfully.")
        except Exception as e:
            logger.error(f"Error loading embedding model: {e}")
            raise e

    def _load_dialogpt_model(self):
        """Load fine-tuned DialoGPT for generation"""
        try:
            logger.info(f"Loading DialoGPT model from {self.dialogpt_model_path}...")
            
            # Check if fine-tuned model exists
            if not os.path.exists(self.dialogpt_model_path):
                logger.warning(f"Fine-tuned model not found at {self.dialogpt_model_path}")
                logger.warning("Using base DialoGPT-medium model instead...")
                model_name = "microsoft/DialoGPT-medium"
            else:
                model_name = self.dialogpt_model_path
            
            self.dialogpt_tokenizer = AutoTokenizer.from_pretrained(model_name)
            self.dialogpt_tokenizer.pad_token = self.dialogpt_tokenizer.eos_token
            
            self.dialogpt_model = AutoModelForCausalLM.from_pretrained(model_name)
            device = "cuda" if torch.cuda.is_available() else "cpu"
            self.dialogpt_model.to(device)
            self.dialogpt_model.eval()
            
            logger.info("DialoGPT model loaded successfully.")
        except Exception as e:
            logger.error(f"Error loading DialoGPT model: {e}")
            self.use_dialogpt = False
            logger.warning("Falling back to template-based responses")

    def _index_data(self):
        """Index tours and policy data for retrieval"""
        logger.info("Indexing data...")
        try:
            # 1. Index Tours
            self.tour_corpus = []
            self.tour_map = []
            
            for tour in self.tours_data:
                text = f"Tour: {tour['title']}. Thời gian: {tour['duration']}. Mô tả: {tour['description']}."
                text += f" Bao gồm: {', '.join(tour['includes'])}."
                self.tour_corpus.append(text)
                self.tour_map.append(tour)

            if self.tour_corpus:
                self.tour_embeddings = self.embedding_model.encode(self.tour_corpus, convert_to_tensor=True)

            # 2. Index Policy/FAQ
            self.policy_corpus = []
            self.policy_answers = []
            
            for item in self.policy_data.get("faq", []):
                self.policy_corpus.append(item['question'])
                self.policy_answers.append(item['answer'])
                
            if "policy" in self.policy_data and "cancellation" in self.policy_data["policy"]:
                self.policy_corpus.append("Chính sách hủy tour như thế nào?")
                self.policy_answers.append("\\n".join(self.policy_data["policy"]["cancellation"]))
                
            if "contact" in self.policy_data:
                contact = self.policy_data["contact"]
                self.policy_corpus.append("Thông tin liên hệ, hotline, địa chỉ?")
                self.policy_answers.append(f"Hotline: {contact['hotline']}, Zalo: {contact['zalo']}, Email: {contact['email']}, Địa chỉ: {contact['address']}")

            if self.policy_corpus:
                self.policy_embeddings = self.embedding_model.encode(self.policy_corpus, convert_to_tensor=True)
                
            logger.info("Data indexing completed.")
            
        except Exception as e:
            logger.error(f"Error indexing data: {e}")

    def _retrieve_relevant_info(self, user_input):
        """Retrieve relevant tour or policy information"""
        try:
            query_embedding = self.embedding_model.encode(user_input, convert_to_tensor=True)
            
            best_result = {"type": None, "data": None, "score": 0}
            
            # Search Tours
            if hasattr(self, 'tour_embeddings'):
                tour_scores = util.cos_sim(query_embedding, self.tour_embeddings)[0]
                top_tour = torch.topk(tour_scores, k=1)
                tour_score = top_tour.values[0].item()
                
                if tour_score > best_result["score"]:
                    best_result = {
                        "type": "tour",
                        "data": self.tour_map[top_tour.indices[0].item()],
                        "score": tour_score
                    }
            
            # Search Policy
            if hasattr(self, 'policy_embeddings'):
                policy_scores = util.cos_sim(query_embedding, self.policy_embeddings)[0]
                top_policy = torch.topk(policy_scores, k=1)
                policy_score = top_policy.values[0].item()
                
                if policy_score > best_result["score"] and policy_score > 0.5:
                    best_result = {
                        "type": "policy",
                        "data": self.policy_answers[top_policy.indices[0].item()],
                        "score": policy_score
                    }
            
            return best_result
        except Exception as e:
            logger.error(f"Error in retrieval: {e}")
            return {"type": None, "data": None, "score": 0}

    def _generate_with_dialogpt(self, user_input, retrieved_info):
        """Generate response using DialoGPT with retrieved context"""
        try:
            # Prepare context from retrieved info
            if retrieved_info["type"] == "tour":
                tour = retrieved_info["data"]
                context = f"Thông tin tour: {tour['title']}, giá {tour['price']:,}đ, thời gian {tour['duration']}. {tour['description']}"
            elif retrieved_info["type"] == "policy":
                context = f"Thông tin: {retrieved_info['data']}"
            else:
                context = ""
            
            # Create prompt for DialoGPT
            if context:
                prompt = f"{context}{self.dialogpt_tokenizer.eos_token}{user_input}{self.dialogpt_tokenizer.eos_token}"
            else:
                prompt = f"{user_input}{self.dialogpt_tokenizer.eos_token}"
            
            # Tokenize
            inputs = self.dialogpt_tokenizer.encode(prompt, return_tensors="pt")
            device = "cuda" if torch.cuda.is_available() else "cpu"
            inputs = inputs.to(device)
            
            # Generate
            with torch.no_grad():
                outputs = self.dialogpt_model.generate(
                    inputs,
                    max_length=inputs.shape[1] + 100,
                    num_return_sequences=1,
                    pad_token_id=self.dialogpt_tokenizer.eos_token_id,
                    do_sample=True,
                    top_k=50,
                    top_p=0.95,
                    temperature=0.7
                )
            
            # Decode response
            response = self.dialogpt_tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            # Extract only the new generated part
            response = response[len(prompt):].strip()
            
            return response if response else self._fallback_response(retrieved_info)
            
        except Exception as e:
            logger.error(f"Error generating with DialoGPT: {e}")
            return self._fallback_response(retrieved_info)

    def _fallback_response(self, retrieved_info):
        """Fallback to template-based response"""
        if retrieved_info["type"] == "tour":
            tour = retrieved_info["data"]
            return f"Tôi tìm thấy thông tin phù hợp:\\n\\n**{tour['title']}**\\n- Giá: {tour['price']:,}đ\\n- Thời gian: {tour['duration']}\\n- Điểm nổi bật: {tour['description']}"
        elif retrieved_info["type"] == "policy":
            return retrieved_info["data"]
        else:
            return "Xin lỗi, tôi chưa hiểu ý bạn. Bạn có thể hỏi về các tour du lịch Nha Trang, giá vé, hoặc chính sách của chúng tôi."

    def generate_response(self, user_input: str, history=None):
        """Main method to generate response using RAG"""
        try:
            logger.info(f"Processing query: {user_input}")
            
            # Step 1: Retrieve relevant information
            retrieved_info = self._retrieve_relevant_info(user_input)
            logger.info(f"Retrieved info type: {retrieved_info['type']}, score: {retrieved_info['score']:.3f}")
            
            # Step 2: Generate response
            if self.use_dialogpt and self.dialogpt_model is not None and retrieved_info["score"] > 0.35:
                # Use DialoGPT to generate natural response
                response = self._generate_with_dialogpt(user_input, retrieved_info)
            else:
                # Fallback to template-based response
                response = self._fallback_response(retrieved_info)
            
            logger.info("Response generated successfully")
            return response, history
            
        except Exception as e:
            logger.error(f"Error generating response: {e}")
            return "Đã có lỗi xảy ra khi xử lý yêu cầu của bạn.", history


# Initialize service
# Set use_dialogpt=True after training the model
llm_service = LLMService(use_dialogpt=False)  # Change to True after training
