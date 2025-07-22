import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Link
} from '@mui/material';

interface InfoDialogsProps {
  openDialog: string | null;
  handleCloseDialog: () => void;
}

const InfoDialogs: React.FC<InfoDialogsProps> = ({
  openDialog,
  handleCloseDialog
}) => {
  return (
    <>
      {/* Heat Map Dialog */}
      <Dialog
        open={openDialog === 'heatMap'}
        onClose={handleCloseDialog}
        aria-labelledby="heat-map-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="heat-map-dialog-title">Temperature Heat Map</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            The Temperature Heat Map layer visualizes surface temperature variations across the urban landscape, 
            helping to identify urban heat islands - areas that experience significantly higher temperatures than 
            surrounding rural areas due to human activities and infrastructure.
          </Typography>
          <Typography variant="body1" paragraph>
            Urban heat islands form in areas with high concentrations of structures that absorb and re-emit the sun's heat, 
            such as buildings, roads, and other infrastructure. These areas can be 1-7°C warmer than outlying areas.
          </Typography>
          <Typography variant="body1" paragraph>
            Strategic tree planting in these hot spots can provide significant cooling through shade and evapotranspiration, 
            reducing local temperatures by 2-8°C and improving thermal comfort for residents.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            <strong>Data Source:</strong>{' '}
            <Link href="https://ladsweb.modaps.eosdis.nasa.gov/" target="_blank" rel="noopener">
              NASA Heat Exposure Data
            </Link>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Planting Zones Dialog */}
      <Dialog
        open={openDialog === 'plantingZones'}
        onClose={handleCloseDialog}
        aria-labelledby="planting-zones-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="planting-zones-dialog-title">No Planting Zone</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            The No Planting Zone layer highlights areas where tree planting is restricted or not recommended due to 
            various constraints including:
          </Typography>
          <Typography component="div">
            <ul>
              <li>Underground utility corridors (power, water, gas, electricity, telecommunications)</li>
              <li>Water system pipes</li>
              <li>Sewer holes</li>
            </ul>
          </Typography>
          <Typography variant="body1" paragraph>
            Avoiding these zones during planning ensures tree survival, prevents infrastructure damage, 
            and reduces maintenance costs over time.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            <strong>Data Sources:</strong>{' '}
            <ul>
                <li>
                    <Link href="https://geohub.lio.gov.on.ca/datasets/mnrf::utility-line/about" target="_blank" rel="noopener">
                        Ontario GeoHub Utility Line Data
                    </Link>
                </li>
                <li>
                    <Link href="https://open.toronto.ca/dataset/watermains/" target="_blank" rel="noopener">
                        Toronto Open Data Watermains Data
                    </Link>   
                </li>
                <li>
                    <Link href="https://open.toronto.ca/dataset/sewer-manholes/" target="_blank" rel="noopener">
                        Toronto Open Data Sewer Data
                    </Link>
                </li>
            </ul>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Tree Equity Dialog */}
      <Dialog
        open={openDialog === 'treeEquity'}
        onClose={handleCloseDialog}
        aria-labelledby="tree-equity-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="tree-equity-dialog-title">Tree Equity</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            The Tree Equity layer visualizes the distribution of tree canopy coverage across different neighborhoods, 
            highlighting disparities in urban forest access. Tree equity is achieved when tree canopy cover is distributed 
            in ways that optimize environmental, social, and economic benefits for all residents.
            <ul>
              <li>A lower tree equity score indicates greater need to plant trees.</li>
              <li>A higher score indicates that a neighborhood has good tree canopy.</li>
            </ul>
          </Typography>
          <Typography variant="body1" paragraph>
            Research shows that low-income neighborhoods and communities of color often have significantly less tree canopy 
            than wealthier areas. This inequity means these communities miss out on critical benefits like:
          </Typography>
          <Typography component="div">
            <ul>
              <li>Reduced air pollution and improved respiratory health</li>
              <li>Lower summer temperatures and decreased heat-related illness</li>
              <li>Improved mental health and reduced stress</li>
            </ul>
          </Typography>
          <Typography variant="body1" paragraph>
            Prioritizing tree planting in areas with low tree equity helps address environmental justice concerns 
            and ensures all residents benefit from urban forestry initiatives.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            <strong>Data Source:</strong>{' '}
            <Link href="https://www.treeequityscore.org/analyzer/toronto" target="_blank" rel="noopener">
              Toronto Tree Equity Score Analyzer (TESA)
            </Link>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default InfoDialogs;
