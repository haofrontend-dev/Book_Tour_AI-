# Docker Training Setup - Quick Reference

## 🚀 Quick Start

### Simple command (recommended):
```bash
cd /workspace/Project_Web/Book_Tour_AI/backend
./train_docker.sh
```

### Manual Docker commands:

**Build training image:**
```bash
docker-compose build training
```

**Run training (CPU):**
```bash
docker-compose --profile training up training
```

**Run training (GPU):**
```bash
# First uncomment GPU section in docker-compose.yml, then:
docker-compose --profile training up training
```

**Run with custom parameters:**
```bash
docker-compose --profile training run training \
  python scripts/train_dialogpt.py --epochs 5 --batch_size 8
```

## 📁 File Structure
```
backend/
├── Dockerfile.training          <- Training Docker image
├── docker-compose.yml           <- Updated with training service
├── train_docker.sh              <- Quick start script
├── training_requirements.txt    <- Training dependencies
├── data/training/
│   └── dialogpt_training_1000plus.jsonl  <- 2,051 samples
├── scripts/
│   └── train_dialogpt.py        <- Training script
└── models/                       <- Output (created automatically)
    └── dialogpt-nhatrang-tour/
        └── final_model/         <- Trained model here
```

## ⏱️ Expected Time
- **GPU**: ~30 minutes
- **CPU**: ~9 hours

## 🔍 Monitor Progress

**View logs:**
```bash
docker-compose --profile training logs -f training
```

**Check if running:**
```bash
docker-compose --profile training ps
```

## ✅ After Training

**1. Verify model exists:**
```bash
ls -lh models/dialogpt-nhatrang-tour/final_model/
```

Should see:
- config.json
- pytorch_model.bin  (~1.4GB)
- tokenizer files

**2. Enable DialoGPT in backend:**
Edit `app/services/llm_service.py` (last line):
```python
llm_service = LLMService(use_dialogpt=True)
```

**3. Restart backend:**
```bash
docker-compose restart backend
```

## 🛠️ Troubleshooting

### Out of memory
```bash
# Reduce batch size
docker-compose --profile training run training \
  python scripts/train_dialogpt.py --batch_size 2
```

### Check Docker resources
```bash
docker stats
```

### Clean up old containers
```bash
docker-compose --profile training down
```

## 💡 GPU Support

To enable GPU (if you have NVIDIA GPU):

1. Install nvidia-docker2
2. Uncomment GPU section in `docker-compose.yml` (lines 24-29)
3. Run training

**Verify GPU in container:**
```bash
docker-compose --profile training run training nvidia-smi
```

## 📊 Files Created

Training will create:
```
models/dialogpt-nhatrang-tour/
├── checkpoint-500/        <- Intermediate checkpoint
├── checkpoint-1000/       <- Intermediate checkpoint  
├── final_model/           <- ⭐ USE THIS
│   ├── config.json
│   ├── pytorch_model.bin
│   └── ...
└── logs/                   <- TensorBoard logs
```

Volume mounts ensure these persist on your host machine!
