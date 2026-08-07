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
  const visibleFilters = [
    "Organization",
    "Manager",
    "Programming Language",
    "Framework",
    "Difficulty",
    "Library",
  ];

  const handleToggle = (id: string) => {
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
          onClick={() => onSelectionChange([])}
        >
          Clear all
        </Button>
      </Box>

      {visibleFilters.map((type) => {
        const items = groupedMetadata[type] ?? [];

        // Remove duplicate values
        const uniqueItems = items.filter(
          (item: any, index: number, self: any[]) =>
            index ===
            self.findIndex(
              (x) => x.value === item.value
            )
        );

        const hasSelectedItem = uniqueItems.some(
          (item) =>
            selectedMetadataIds.includes(item.id)
        );

        // Hide only if:
        // - no values exist
        // - only one value exists AND it isn't selected
        if (
          uniqueItems.length === 0 ||
          (uniqueItems.length === 1 &&
            !hasSelectedItem)
        ) {
          return null;
        }

        return (
          <Accordion
            key={type}
            defaultExpanded
            elevation={0}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                {type}
              </Typography>
            </AccordionSummary>

            <AccordionDetails
              sx={{
                pt: 0,
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              {uniqueItems.map((item: any) => (
                <FormControlLabel
                  key={item.id}
                  control={
                    <Checkbox
                      checked={selectedMetadataIds.includes(
                        item.id
                      )}
                      onChange={() =>
                        handleToggle(item.id)
                      }
                    />
                  }
                  sx={{
                    alignItems: "flex-start",
                    width: "100%",
                    m: 0,
                    mb: 0.5,

                    "& .MuiFormControlLabel-label": {
                      width: "100%",
                    },
                  }}
                  label={
                    <Typography
                      sx={{
                        fontSize: 14,
                        lineHeight: 1.4,
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.value}
                    </Typography>
                  }
                />
              ))}
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Paper>
  );
}

export default FilterSidebar;