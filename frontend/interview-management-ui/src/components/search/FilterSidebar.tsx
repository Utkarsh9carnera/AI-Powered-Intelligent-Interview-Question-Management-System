import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Typography,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";

type FilterSidebarProps = {
  groupedMetadata: Record<string, any[]>;
  selectedMetadataIds: string[];
  onSelectionChange: (
    metadataIds: string[]
  ) => void;
};

function FilterSidebar({
  groupedMetadata,
  selectedMetadataIds,
  onSelectionChange,
}: FilterSidebarProps) {

  const handleToggle = (
    id: string
  ) => {
    if (selectedMetadataIds.includes(id)) {
      onSelectionChange(
        selectedMetadataIds.filter(
          (x) => x !== id
        )
      );
    } else {
      onSelectionChange([
        ...selectedMetadataIds,
        id,
      ]);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: 270,
        p: 3,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        bgcolor: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
          }}
        >
          Filters
        </Typography>

        <Button
          size="small"
          onClick={() =>
            onSelectionChange([])
          }
        >
          Clear all
        </Button>
      </Box>

      {Object.entries(groupedMetadata).map(
        ([type, items]) => (
          <Accordion
            key={type}
            defaultExpanded
            elevation={0}
          >
            <AccordionSummary
              expandIcon={
                <ExpandMoreIcon />
              }
            >
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                {type}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              {items.map(
                (item: any) => (
                  <FormControlLabel
                    key={item.id}
                    control={
                      <Checkbox
                        checked={selectedMetadataIds.includes(
                          item.id
                        )}
                        onChange={() =>
                          handleToggle(
                            item.id
                          )
                        }
                      />
                    }
                    label={item.value}
                  />
                )
              )}
            </AccordionDetails>
          </Accordion>
        )
      )}

      
    </Paper>
  );
}

export default FilterSidebar;