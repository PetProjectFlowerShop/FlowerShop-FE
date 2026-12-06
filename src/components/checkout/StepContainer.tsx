import { Box } from '@mui/material';
import type { ReactNode } from 'react';

type StepContainerProps = {
  children: ReactNode;
  active?: boolean;
};

export const StepContainer = ({ children, active }: StepContainerProps) => {
  return (
    <Box
      sx={{
        border: (theme) =>
          `1px solid ${active ? theme.palette.action.active : theme.palette.action.disabled}`,
        borderRadius: '12px',
        paddingY: { xs: 5, tablet: 10 },
        paddingX: { xs: 4, tablet: 8 },
        display: 'flex',
        gap: 2,
      }}
    >
      {children}
    </Box>
  );
};
