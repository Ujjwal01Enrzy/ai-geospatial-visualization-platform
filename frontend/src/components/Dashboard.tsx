import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
} from '@mui/material';
import {
  CloudUpload,
  Analytics,
  Layers,
  TrendingUp,
} from '@mui/icons-material';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const stats = [
  { title: 'Total Datasets', value: '1,234', icon: <Layers />, color: '#2196f3' },
  { title: 'Active Jobs', value: '42', icon: <Analytics />, color: '#4caf50' },
  { title: 'Data Ingested', value: '4.5 TB', icon: <CloudUpload />, color: '#ff9800' },
  { title: 'AI Models', value: '12', icon: <TrendingUp />, color: '#9c27b0' },
];

const processingData = [
  { name: 'Mon', jobs: 45, completed: 42 },
  { name: 'Tue', jobs: 52, completed: 48 },
  { name: 'Wed', jobs: 61, completed: 58 },
  { name: 'Thu', jobs: 48, completed: 45 },
  { name: 'Fri', jobs: 70, completed: 65 },
  { name: 'Sat', jobs: 38, completed: 36 },
  { name: 'Sun', jobs: 30, completed: 28 },
];

const detectionData = [
  { category: 'Buildings', count: 1234 },
  { category: 'Roads', count: 856 },
  { category: 'Water', count: 432 },
  { category: 'Vegetation', count: 678 },
  { category: 'Vehicles', count: 234 },
];

function Dashboard() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Platform Dashboard
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.title}>
            <Card sx={{ backgroundColor: 'background.paper' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      backgroundColor: stat.color,
                      borderRadius: 2,
                      p: 1,
                      mr: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Typography variant="h4" component="div">
                    {stat.value}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Processing Activity (Last 7 Days)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={processingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="jobs" stroke="#2196f3" />
                <Line type="monotone" dataKey="completed" stroke="#4caf50" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Detected Objects
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={detectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#2196f3" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Box sx={{ mt: 2 }}>
              {[
                'Object detection completed on dataset_2025_10_26',
                'New satellite imagery ingested from Sentinel-2',
                'Land cover segmentation in progress (45% complete)',
                'Model training completed: YOLOv8 buildings v2.0',
                'Change detection analysis completed for urban area',
              ].map((activity, index) => (
                <Typography key={index} variant="body2" sx={{ py: 1, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  • {activity}
                </Typography>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
