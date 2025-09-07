import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';

type EmptyStateProps = {
  message?: string;
  getMore?: () => void;
};

export function EmptyState({ message, getMore }: EmptyStateProps) {
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-sm h-sm">
      <div className="flex items-center justify-center">
        <Button
          startIcon={<SearchIcon />}
          sx={{ color: 'white' }}
          onClick={getMore}
        >
          <h3 className="text-xl"> {message || 'Get more...'}</h3>
        </Button>
      </div>
    </div>
  );
}
