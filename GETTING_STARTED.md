# Getting Started Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites

Ensure you have installed:
- Docker Desktop (with Docker Compose)
- Python 3.10+ (for local development)
- Node.js 18+ (for frontend development)
- Git

### Step 1: Clone and Setup

```powershell
# Navigate to the project
cd C:\Users\utyag\geospatial-ai-platform

# Copy environment file
Copy-Item .env.example .env

# Edit .env and add your API keys (optional for initial testing)
```

### Step 2: Start Infrastructure with Docker

```powershell
# Start all services (PostgreSQL, Redis, MinIO, Backend, Frontend)
docker-compose up -d

# Check if services are running
docker-compose ps
```

**Services will be available at:**
- Frontend Dashboard: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/api/docs
- MinIO Console: http://localhost:9001 (minioadmin/minioadmin)
- Airflow: http://localhost:8080 (admin/admin)

### Step 3: Initialize Database

```powershell
# The database will auto-initialize on first run
# To manually verify PostGIS:
docker-compose exec postgres psql -U geouser -d geospatial_db -c "SELECT PostGIS_Version();"
```

### Step 4: Access the Platform

1. Open browser to http://localhost:3000
2. Navigate through:
   - Dashboard - View platform statistics
   - Map View - Interactive geospatial visualization
   - Analytics - Run AI/ML analysis
   - Data Ingestion - Upload datasets
   - Models - Manage AI models

---

## 📖 Detailed Setup

### Local Development (Without Docker)

#### Backend Setup

```powershell
cd backend

# Create virtual environment
python -m venv venv
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
$env:DATABASE_URL="postgresql+asyncpg://geouser:geopass@localhost:5432/geospatial_db"

# Run development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

```powershell
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🗺️ Using the Platform

### 1. Data Ingestion

**Upload geospatial files:**

```powershell
# Via API
curl -X POST "http://localhost:8000/api/v1/ingestion/upload" `
  -F "file=@satellite_image.tif" `
  -F "source_type=sentinel"
```

**Or use the web interface:**
1. Go to "Data Ingestion" tab
2. Click "Select Files"
3. Choose GeoTIFF, GeoJSON, Shapefile, or LAS files
4. Upload

### 2. Running AI Analytics

**Object Detection:**

```powershell
curl -X POST "http://localhost:8000/api/v1/analytics/detect" `
  -F "image=@aerial_image.jpg" `
  -F "model=yolov8" `
  -F "confidence=0.5"
```

**Semantic Segmentation:**

```powershell
curl -X POST "http://localhost:8000/api/v1/analytics/segment" `
  -F "image=@satellite_image.tif" `
  -F "model=unet"
```

### 3. Querying Features (OGC API)

```powershell
# Get all collections
curl "http://localhost:8000/api/v1/features/collections"

# Get buildings in bounding box
curl "http://localhost:8000/api/v1/features/collections/buildings/items?bbox=-122.5,37.7,-122.3,37.9&limit=50"
```

### 4. Map Visualization

The Map View supports:
- **2D/3D toggle** - Switch between flat and 3D perspectives
- **Layer control** - Toggle buildings, roads, water bodies, vegetation
- **Opacity adjustment** - Control layer transparency
- **Vector tiles (MVT)** - Fast, scalable rendering
- **Interactive popups** - Click features for details

**Adding custom Mapbox token:**
1. Get free token from https://www.mapbox.com/
2. Edit `frontend/src/components/MapView.tsx`
3. Replace `MAPBOX_TOKEN` value

---

## 🤖 AI/ML Model Training

### Train YOLOv8 for Building Detection

```powershell
cd ml/training

# Prepare your dataset in YOLO format
python train_yolov8.py
```

### Train U-Net for Land Cover

```powershell
cd ml/training

# Prepare imagery and masks
python train_unet.py
```

**Dataset structure:**
```
datasets/
├── buildings/
│   ├── images/
│   │   ├── train/
│   │   └── val/
│   ├── labels/
│   │   ├── train/
│   │   └── val/
│   └── data.yaml
```

---

## 🔧 Configuration

### Environment Variables

Edit `.env` file:

```bash
# Database
DATABASE_URL=postgresql+asyncpg://geouser:geopass@localhost:5432/geospatial_db

# Object Storage
STORAGE_TYPE=minio  # or s3, gcs
MINIO_ENDPOINT=localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# External Data Sources
SENTINEL_HUB_CLIENT_ID=your_client_id
SENTINEL_HUB_CLIENT_SECRET=your_secret
PLANET_API_KEY=your_api_key

# Mapbox
VITE_MAPBOX_TOKEN=pk.your_token
```

---

## 🐛 Troubleshooting

### Backend not starting

```powershell
# Check logs
docker-compose logs backend

# Restart service
docker-compose restart backend
```

### Database connection issues

```powershell
# Verify PostgreSQL is running
docker-compose ps postgres

# Check connection
docker-compose exec postgres psql -U geouser -d geospatial_db
```

### Frontend build errors

```powershell
# Clear node_modules and reinstall
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
```

### Port already in use

```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

---

## 📚 Next Steps

1. **Add your data sources** - Configure Sentinel Hub, Planet, or upload local files
2. **Train custom models** - Use your own datasets for detection/segmentation
3. **Set up workflows** - Create Airflow DAGs for automated processing
4. **Deploy to production** - Use Kubernetes manifests in `infrastructure/kubernetes/`
5. **Enable monitoring** - Set up Prometheus and Grafana

---

## 🆘 Support

- **Documentation**: See `docs/` folder
- **API Reference**: http://localhost:8000/api/docs
- **Issues**: Create GitHub issue
- **Community**: Join discussion forum

---

## 🎓 Learning Resources

- [PostGIS Documentation](https://postgis.net/docs/)
- [deck.gl Examples](https://deck.gl/examples)
- [YOLOv8 Guide](https://docs.ultralytics.com/)
- [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/)
- [OGC API Features](https://ogcapi.ogc.org/features/)
