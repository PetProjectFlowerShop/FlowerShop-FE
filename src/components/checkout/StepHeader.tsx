import type { StepStatus } from '@/types/checkout';
import { alpha, Box, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

type StepHeaderProps = {
  number: number;
  title: string;
  status: StepStatus;
};

export const StepHeader = ({ number, title, status }: StepHeaderProps) => {
  const isActive = status === 'active';
  const isCompleted = status === 'completed';
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
      }}
    >
      <Typography
        sx={(theme) => ({
          backgroundColor: isCompleted
            ? theme.palette.primary.main
            : isActive
              ? alpha(theme.palette.primary.main, 0.13)
              : theme.palette.action.disabledBackground,
          border: isActive ? `1px solid ${theme.palette.primary.main}` : '1px solid transparent',
          borderRadius: '50%',
          width: 40,
          height: 40,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isCompleted
            ? theme.palette.primary.contrastText
            : isActive
              ? theme.palette.text.primary
              : theme.palette.text.disabled,
        })}
      >
        {isCompleted ? <CheckIcon fontSize="small" /> : number}
      </Typography>
      <Typography variant="h4" sx={{ display: 'flex', alignItems: 'center' }}>
        {title}
      </Typography>
    </Box>
  );
};
