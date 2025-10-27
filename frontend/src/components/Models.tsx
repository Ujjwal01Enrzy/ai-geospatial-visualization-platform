import React from 'react';
import { Box, Paper, Typography, Grid, Card, CardContent, Chip, Button } from '@mui/material';

const modelList = [
  { id: 1, name: 'YOLOv8 Buildings', task: 'Detection', accuracy: 0.89, status: 'Active' },
  { id: 2, name: 'U-Net Land Cover', task: 'Segmentation', accuracy: 0.91, status: 'Active' },
  { id: 3, name: 'Detectron2 Ships', task: 'Detection', accuracy: 0.93, status: 'Active' },
  { id: 4, name: 'LSTM Crop Yield', task: 'Forecasting', accuracy: 0.85, status: 'Active' },
];

function Models() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        AI/ML Models
      </Typography>

      <Grid container spacing={3}>
        {modelList.map((model) => (
          <Grid item xs={12} sm={6} md={4} key={model.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {model.name}
                </Typography>
                <Chip label={model.task} size="small" color="primary" sx={{ mb: 1 }} />
                <Chip label={model.status} size="small" color="success" sx={{ mb: 1, ml: 1 }} />
                <Typography variant="body2">Accuracy: {(model.accuracy * 100).toFixed(1)}%</Typography>
                <Box sx={{ mt: 2 }}>
                  <Button size="small" variant="outlined" sx={{ mr: 1 }}>
                    Details
                  </Button>
                  <Button size="small" variant="contained">
                    Deploy
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Models;
