import {
  Box,
  Paper,
  List,
  ListItemButton,
  ListItemText,
  Button,
  CircularProgress,
  Popper,
} from '@mui/material';
import { Link } from 'react-router-dom';

import type { ProductCardType } from '@/types/product';

type Props = {
  anchorEl: HTMLElement | null;
  open: boolean;
  products: ProductCardType[];
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  onClear: () => void;
  onShowAll: () => void;
};

export function SearchDropdown({
  anchorEl,
  open,
  products,
  isLoading,
  isError,
  isSuccess,
  onClear,
  onShowAll,
}: Props) {
  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      placement="bottom-start"
      sx={{
        width: anchorEl?.clientWidth,
        zIndex: 1300,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          mt: 1,
          maxHeight: 320,
          overflowY: 'auto',
          borderRadius: 2,
        }}
      >
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
            <CircularProgress size={24} />
          </Box>
        ) : isError ? (
          <Box sx={{ p: 2 }}>Failed to load products</Box>
        ) : isSuccess && products.length === 0 ? (
          <Box sx={{ p: 2 }}>No products found</Box>
        ) : (
          <>
            <List disablePadding>
              {products.map((product) => (
                <ListItemButton
                  key={product.id}
                  component={Link}
                  to={`/catalog/${product.id}`}
                  onClick={onClear}
                >
                  <ListItemText primary={product.name} />
                </ListItemButton>
              ))}
            </List>

            <Button
              fullWidth
              onClick={onShowAll}
              sx={{
                justifyContent: 'center',
                borderTop: '1px solid',
                borderColor: 'divider',
                borderRadius: 0,
                py: 1.5,
              }}
            >
              Show all
            </Button>
          </>
        )}
      </Paper>
    </Popper>
  );
}
