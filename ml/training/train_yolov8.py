"""
YOLOv8 Training Script for Building Detection
"""
import torch
from ultralytics import YOLO
import yaml
from pathlib import Path

# Configuration
CONFIG = {
    'data': 'datasets/buildings/data.yaml',
    'model': 'yolov8n.pt',  # Pretrained model
    'epochs': 100,
    'imgsz': 640,
    'batch': 16,
    'device': 'cuda' if torch.cuda.is_available() else 'cpu',
    'project': 'runs/detect',
    'name': 'building_detector',
}

def prepare_dataset():
    """
    Prepare dataset in YOLO format
    
    Expected structure:
    datasets/buildings/
    ├── images/
    │   ├── train/
    │   └── val/
    ├── labels/
    │   ├── train/
    │   └── val/
    └── data.yaml
    """
    data_yaml = {
        'path': '../datasets/buildings',
        'train': 'images/train',
        'val': 'images/val',
        'nc': 1,  # number of classes
        'names': ['building']
    }
    
    Path('datasets/buildings').mkdir(parents=True, exist_ok=True)
    with open('datasets/buildings/data.yaml', 'w') as f:
        yaml.dump(data_yaml, f)
    
    print("Dataset structure created")

def train_model():
    """Train YOLOv8 model"""
    print(f"Training on device: {CONFIG['device']}")
    
    # Load pretrained model
    model = YOLO(CONFIG['model'])
    
    # Train the model
    results = model.train(
        data=CONFIG['data'],
        epochs=CONFIG['epochs'],
        imgsz=CONFIG['imgsz'],
        batch=CONFIG['batch'],
        device=CONFIG['device'],
        project=CONFIG['project'],
        name=CONFIG['name'],
        verbose=True,
    )
    
    print("Training completed!")
    return results

def export_model(model_path: str):
    """Export model for deployment"""
    model = YOLO(model_path)
    
    # Export to ONNX
    model.export(format='onnx')
    
    # Export to TorchScript
    model.export(format='torchscript')
    
    print("Model exported successfully")

if __name__ == '__main__':
    # Prepare dataset
    prepare_dataset()
    
    # Train model
    results = train_model()
    
    # Export best model
    best_model_path = Path(CONFIG['project']) / CONFIG['name'] / 'weights' / 'best.pt'
    if best_model_path.exists():
        export_model(str(best_model_path))
