import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { CloudUpload, PlayArrow } from '@mui/icons-material';

const models = [
  { id: 'yolov8', name: 'YOLOv8 Object Detection', task: 'detection' },
  { id: 'unet', name: 'U-Net Segmentation', task: 'segmentation' },
  { id: 'change', name: 'Change Detection', task: 'change' },
  { id: 'forecast', name: 'Time-series Forecasting', task: 'forecasting' },
];

function Analytics() {
  const [selectedModel, setSelectedModel] = useState('yolov8');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleRunAnalytics = () => {
    console.log('Running analytics with:', selectedModel, selectedFile);
    // TODO: Call API to run analytics
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        AI Analytics
      </Typography>

      <Grid container spacing={3}>
        {/* Input Panel */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Configure Analysis
            </Typography>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Select Model</InputLabel>
              <Select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                label="Select Model"
              >
                {models.map((model) => (
                  <MenuItem key={model.id} value={model.id}>
                    {model.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button
              variant="outlined"
              component="label"
              fullWidth
              startIcon={<CloudUpload />}
              sx={{ mb: 2 }}
            >
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*,.tif,.tiff"
                onChange={handleFileSelect}
              />
            </Button>

            {selectedFile && (
              <Typography variant="body2" sx={{ mb: 2 }}>
                Selected: {selectedFile.name}
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              startIcon={<PlayArrow />}
              onClick={handleRunAnalytics}
              disabled={!selectedFile}
            >
              Run Analysis
            </Button>
          </Paper>

          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Jobs
            </Typography>
            {['Building detection - Completed', 'Road segmentation - In Progress', 'Change analysis - Queued'].map(
              (job, idx) => (
                <Chip key={idx} label={job} sx={{ m: 0.5 }} size="small" />
              )
            )}
          </Paper>
        </Grid>

        {/* Results Panel */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, minHeight: 500 }}>
            <Typography variant="h6" gutterBottom>
              Analysis Results
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 400,
                border: '2px dashed rgba(255,255,255,0.2)',
                borderRadius: 2,
              }}
            >
              <Typography color="text.secondary">
                Run an analysis to see results here
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Model Cards */}
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Available AI Models
          </Typography>
          <Grid container spacing={2}>
            {models.map((model) => (
              <Grid item xs={12} sm={6} md={3} key={model.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {model.name}
                    </Typography>
                    <Chip label={model.task} size="small" color="primary" />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      mAP: 0.89 | Speed: 45ms
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Details</Button>
                    <Button size="small">Use Model</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Analytics;
