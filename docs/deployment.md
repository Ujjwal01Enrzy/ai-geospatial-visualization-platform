# Deployment Guide

## 🚀 Production Deployment

### Cloud Platforms

#### AWS Deployment

**Architecture:**
```
ALB → ECS (Backend) → RDS PostgreSQL + PostGIS
    → S3 (Object Storage)
    → EKS (ML Processing)
    → CloudFront (Frontend)
```

**Steps:**

1. **Database Setup**
```bash
# Create RDS PostgreSQL with PostGIS
aws rds create-db-instance \
  --db-instance-identifier geospatial-db \
  --db-instance-class db.t3.medium \
  --engine postgres \
  --engine-version 15.4 \
  --master-username geouser \
  --master-user-password YourPassword \
  --allocated-storage 100
```

2. **Object Storage**
```bash
# Create S3 bucket
aws s3 mb s3://geospatial-data-prod

# Set up lifecycle policies
aws s3api put-bucket-lifecycle-configuration \
  --bucket geospatial-data-prod \
  --lifecycle-configuration file://s3-lifecycle.json
```

3. **Container Deployment (ECS)**
```bash
# Build and push Docker images
docker build -t geospatial-backend:latest ./backend
docker tag geospatial-backend:latest YOUR_ECR_REPO/backend:latest
docker push YOUR_ECR_REPO/backend:latest

# Deploy to ECS using Terraform or CloudFormation
```

4. **GPU Cluster for ML (EKS)**
```bash
# Create EKS cluster with GPU nodes
eksctl create cluster \
  --name geospatial-ml \
  --region us-east-1 \
  --nodegroup-name gpu-nodes \
  --node-type p3.2xlarge \
  --nodes 2
```

---

#### GCP Deployment

**Architecture:**
```
Cloud Load Balancer → Cloud Run (Backend)
                    → Cloud SQL PostgreSQL + PostGIS
                    → GCS (Object Storage)
                    → GKE (ML Processing)
                    → Cloud CDN (Frontend)
```

**Steps:**

1. **Database**
```bash
gcloud sql instances create geospatial-db \
  --database-version=POSTGRES_15 \
  --tier=db-n1-standard-2 \
  --region=us-central1
```

2. **Backend Deployment**
```bash
# Build and deploy to Cloud Run
gcloud builds submit --tag gcr.io/PROJECT_ID/backend
gcloud run deploy geospatial-backend \
  --image gcr.io/PROJECT_ID/backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

### Kubernetes Deployment

**Prerequisites:**
- Kubernetes cluster (1.25+)
- kubectl configured
- Helm 3.x

**Deploy with Helm:**

```bash
# Add Helm repository
helm repo add geospatial ./infrastructure/kubernetes/helm

# Install platform
helm install geospatial geospatial/geospatial-platform \
  --namespace geospatial \
  --create-namespace \
  --values values-prod.yaml
```

**Kubernetes Manifests:**

```yaml
# backend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: geospatial-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: geospatial-backend:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: url
        resources:
          requests:
            memory: "2Gi"
            cpu: "1000m"
          limits:
            memory: "4Gi"
            cpu: "2000m"
```

---

## 🔐 Security Hardening

### 1. API Security

```python
# backend/core/security.py
from fastapi import Security, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()

async def verify_token(credentials: HTTPAuthorizationCredentials = Security(security)):
    token = credentials.credentials
    # Implement JWT verification
    if not verify_jwt(token):
        raise HTTPException(status_code=401, detail="Invalid token")
    return token
```

### 2. HTTPS/TLS

```nginx
# nginx.conf
server {
    listen 443 ssl http2;
    server_name api.geospatial-platform.com;
    
    ssl_certificate /etc/ssl/certs/cert.pem;
    ssl_certificate_key /etc/ssl/private/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    
    location / {
        proxy_pass http://backend:8000;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $host;
    }
}
```

### 3. Database Encryption

```sql
-- Enable encryption at rest
ALTER DATABASE geospatial_db SET ssl = on;

-- Row-level security
CREATE POLICY user_isolation ON features
  USING (user_id = current_user_id());
```

---

## 📊 Monitoring

### Prometheus + Grafana

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'geospatial-backend'
    static_configs:
      - targets: ['backend:8000']
  
  - job_name: 'postgres'
    static_configs:
      - targets: ['postgres-exporter:9187']
```

**Grafana Dashboards:**
- API Performance
- Database Metrics
- ML Job Status
- Geospatial Query Performance

---

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: |
          cd backend
          pip install -r requirements.txt
          pytest tests/

  build-and-deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build Docker images
        run: |
          docker build -t backend:${{ github.sha }} ./backend
          
      - name: Push to registry
        run: |
          docker push YOUR_REGISTRY/backend:${{ github.sha }}
          
      - name: Deploy to Kubernetes
        run: |
          kubectl set image deployment/backend backend=YOUR_REGISTRY/backend:${{ github.sha }}
```

---

## 📈 Scaling

### Horizontal Scaling

**Backend:**
```bash
# Scale backend replicas
kubectl scale deployment backend --replicas=10

# Auto-scaling
kubectl autoscale deployment backend --min=3 --max=20 --cpu-percent=70
```

**Database:**
- Use read replicas for queries
- Partition large tables by region/time
- Connection pooling (PgBouncer)

**ML Processing:**
- GPU node pools for inference
- Batch processing with queues (Celery/RabbitMQ)

### Caching Strategy

```python
import redis
from functools import wraps

redis_client = redis.Redis(host='redis', port=6379)

def cache_result(ttl=3600):
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            cache_key = f"{func.__name__}:{str(args)}:{str(kwargs)}"
            cached = redis_client.get(cache_key)
            
            if cached:
                return json.loads(cached)
            
            result = await func(*args, **kwargs)
            redis_client.setex(cache_key, ttl, json.dumps(result))
            return result
        return wrapper
    return decorator
```

---

## 🔧 Database Optimization

### Spatial Indexes

```sql
-- Create spatial index
CREATE INDEX idx_features_geom ON features USING GIST(geom);

-- Cluster table by spatial index
CLUSTER features USING idx_features_geom;

-- Analyze for query planner
ANALYZE features;
```

### Partitioning

```sql
-- Partition by date
CREATE TABLE features (
    id SERIAL,
    geom GEOMETRY(Point, 4326),
    created_at TIMESTAMP
) PARTITION BY RANGE (created_at);

CREATE TABLE features_2025_10 PARTITION OF features
    FOR VALUES FROM ('2025-10-01') TO ('2025-11-01');
```

---

## 🌍 CDN Configuration

### CloudFront (AWS)

```json
{
  "DistributionConfig": {
    "Origins": [
      {
        "Id": "frontend-origin",
        "DomainName": "geospatial-platform.s3.amazonaws.com",
        "S3OriginConfig": {
          "OriginAccessIdentity": ""
        }
      }
    ],
    "DefaultCacheBehavior": {
      "TargetOriginId": "frontend-origin",
      "ViewerProtocolPolicy": "redirect-to-https",
      "Compress": true,
      "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6"
    }
  }
}
```

---

## 📋 Checklist

Before going to production:

- [ ] SSL/TLS certificates configured
- [ ] Database backups automated
- [ ] Monitoring and alerting set up
- [ ] API rate limiting enabled
- [ ] Security audit completed
- [ ] Load testing performed
- [ ] Disaster recovery plan documented
- [ ] Secrets management (AWS Secrets Manager/Vault)
- [ ] Log aggregation (ELK/CloudWatch)
- [ ] Performance optimization
- [ ] Documentation updated
- [ ] Team trained on operations

---

## 🚨 Incident Response

### Rollback Procedure

```bash
# Kubernetes rollback
kubectl rollout undo deployment/backend

# Docker rollback
docker service update --rollback backend
```

### Health Checks

```python
@app.get("/health/ready")
async def readiness_check():
    # Check database
    # Check Redis
    # Check object storage
    return {"status": "ready"}

@app.get("/health/live")
async def liveness_check():
    return {"status": "alive"}
```
