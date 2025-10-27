import React, { useState } from 'react';
import { Box, Paper, Typography, Button, List, ListItem, ListItemText, Chip } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';

function DataIngestion() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles(Array.from(event.target.files));
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Data Ingestion
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Upload Geospatial Data
        </Typography>
        <Button variant="contained" component="label" startIcon={<CloudUpload />}>
          Select Files
          <input type="file" hidden multiple accept=".tif,.tiff,.geojson,.shp,.las,.laz" onChange={handleFileUpload} />
        </Button>
        {files.length > 0 && (
          <List>
            {files.map((file, idx) => (
              <ListItem key={idx}>
                <ListItemText primary={file.name} secondary={`${(file.size / 1024 / 1024).toFixed(2)} MB`} />
                <Chip label="Ready" color="success" size="small" />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Data Sources
        </Typography>
        <Typography variant="body2">Configure external data sources like Sentinel Hub, Landsat, Planet API</Typography>
      </Paper>
    </Box>
  );
}

export default DataIngestion;
