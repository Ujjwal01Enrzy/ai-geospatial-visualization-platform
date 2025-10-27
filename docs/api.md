# API Documentation

## Base URL

```
http://localhost:8000/api/v1
```

## Interactive Documentation

- Swagger UI: http://localhost:8000/api/docs
- ReDoc: http://localhost:8000/api/redoc

---

## Authentication

Currently using API key authentication (to be implemented):

```http
Authorization: Bearer YOUR_API_KEY
```

---

## Endpoints

### Data Ingestion

#### Upload File

```http
POST /api/v1/ingestion/upload
Content-Type: multipart/form-data

file: (binary)
source_type: string (manual|sentinel|landsat|drone|lidar)
```

**Response:**
```json
{
  "job_id": "uuid",
  "status": "pending",
  "source": "manual",
  "created_at": "2025-10-26T00:00:00Z",
  "files_processed": 0
}
```

#### Register Data Source

```http
POST /api/v1/ingestion/source
Content-Type: application/json

{
  "name": "Sentinel Hub",
  "source_type": "sentinel",
  "url": "https://services.sentinel-hub.com",
  "api_key": "your_key",
  "metadata": {}
}
```

---

### OGC API - Features

#### List Collections

```http
GET /api/v1/features/collections
```

**Response:**
```json
[
  {
    "id": "buildings",
    "title": "Detected Buildings",
    "description": "Buildings detected from satellite imagery using AI",
    "extent": {
      "spatial": {
        "bbox": [[-180, -90, 180, 90]]
      }
    }
  }
]
```

#### Get Features

```http
GET /api/v1/features/collections/{collection_id}/items
?bbox=-122.5,37.7,-122.3,37.9
&datetime=2025-10-01/2025-10-26
&limit=50
&offset=0
```

**Response:**
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "id": "building_001",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[...]]
      },
      "properties": {
        "name": "Sample Building",
        "confidence": 0.95,
        "area_sqm": 250.5
      }
    }
  ],
  "numberMatched": 1,
  "numberReturned": 1
}
```

---

### AI Analytics

#### Object Detection

```http
POST /api/v1/analytics/detect
Content-Type: multipart/form-data

image: (binary)
model: string (yolov8|detectron2|faster-rcnn)
confidence: float (0.0-1.0)
classes: array[string] (optional)
```

#### Semantic Segmentation

```http
POST /api/v1/analytics/segment
Content-Type: multipart/form-data

image: (binary)
model: string (unet|deeplabv3|segformer)
classes: array[string] (optional)
```

#### Change Detection

```http
POST /api/v1/analytics/change-detection
Content-Type: multipart/form-data

before_image: (binary)
after_image: (binary)
threshold: float (0.0-1.0)
```

#### Time-series Forecasting

```http
POST /api/v1/analytics/forecast
Content-Type: application/json

{
  "task": "forecasting",
  "dataset_id": "crop_yields_2024",
  "model_id": "lstm_crop_yield",
  "parameters": {
    "forecast_horizon": 30,
    "features": ["ndvi", "temperature", "rainfall"]
  }
}
```

#### Get Job Status

```http
GET /api/v1/analytics/jobs/{job_id}
```

**Response:**
```json
{
  "job_id": "uuid",
  "task": "object_detection",
  "status": "completed",
  "progress": 100.0,
  "created_at": "2025-10-26T00:00:00Z",
  "completed_at": "2025-10-26T00:05:00Z",
  "result_url": "/api/v1/analytics/results/uuid",
  "metrics": {
    "objects_detected": 42,
    "avg_confidence": 0.87
  }
}
```

---

### Tiles

#### Get Vector Tile (MVT)

```http
GET /api/v1/tiles/{z}/{x}/{y}.mvt?layer=buildings
```

**Response:** Binary Mapbox Vector Tile

#### Get Raster Tile

```http
GET /api/v1/tiles/raster/{dataset}/{z}/{x}/{y}.png?bands=1,2,3
```

**Response:** PNG image

#### Get TileJSON

```http
GET /api/v1/tiles/metadata/{dataset}
```

**Response:**
```json
{
  "tilejson": "3.0.0",
  "name": "buildings",
  "tiles": ["http://localhost:8000/api/v1/tiles/{z}/{x}/{y}.mvt?layer=buildings"],
  "minzoom": 0,
  "maxzoom": 18,
  "bounds": [-180, -85.05, 180, 85.05],
  "vector_layers": [...]
}
```

---

### ML Models

#### List Models

```http
GET /api/v1/models?task=detection&status=active
```

**Response:**
```json
[
  {
    "model_id": "yolov8_buildings",
    "name": "YOLOv8 Building Detector",
    "version": "1.0.0",
    "task": "object_detection",
    "framework": "pytorch",
    "metrics": {
      "mAP": 0.89,
      "inference_time_ms": 45.2
    },
    "status": "active"
  }
]
```

#### Get Model Details

```http
GET /api/v1/models/{model_id}
```

#### Get Model Metrics

```http
GET /api/v1/models/{model_id}/metrics
```

#### Run Prediction

```http
POST /api/v1/models/{model_id}/predict
Content-Type: application/json

{
  "input": {
    "image_url": "s3://bucket/image.jpg"
  }
}
```

---

## Error Responses

```json
{
  "detail": "Error message",
  "status_code": 400
}
```

**Common Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

---

## Rate Limiting

Currently no rate limiting implemented. For production:
- 1000 requests/hour for authenticated users
- 100 requests/hour for anonymous users

---

## Webhooks

Configure webhooks for job completion:

```http
POST /api/v1/webhooks
Content-Type: application/json

{
  "url": "https://your-server.com/webhook",
  "events": ["job.completed", "job.failed"],
  "secret": "your_webhook_secret"
}
```

---

## Examples

### Python

```python
import requests

# Upload file
with open('image.tif', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/api/v1/ingestion/upload',
        files={'file': f},
        data={'source_type': 'manual'}
    )
    job = response.json()
    print(f"Job ID: {job['job_id']}")

# Run detection
with open('aerial.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/api/v1/analytics/detect',
        files={'image': f},
        data={'model': 'yolov8', 'confidence': 0.5}
    )
    result = response.json()
```

### JavaScript

```javascript
// Query features
const response = await fetch(
  'http://localhost:8000/api/v1/features/collections/buildings/items?limit=50'
);
const features = await response.json();

// Upload file
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('source_type', 'manual');

const uploadResponse = await fetch(
  'http://localhost:8000/api/v1/ingestion/upload',
  {
    method: 'POST',
    body: formData
  }
);
```

### cURL

```bash
# Get collections
curl http://localhost:8000/api/v1/features/collections

# Upload file
curl -X POST http://localhost:8000/api/v1/ingestion/upload \
  -F "file=@satellite.tif" \
  -F "source_type=sentinel"

# Run detection
curl -X POST http://localhost:8000/api/v1/analytics/detect \
  -F "image=@aerial.jpg" \
  -F "model=yolov8" \
  -F "confidence=0.5"
```
