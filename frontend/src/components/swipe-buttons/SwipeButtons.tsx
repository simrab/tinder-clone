import ClearIcon from '@mui/icons-material/Clear';
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from '@mui/material/IconButton';

type SwipeButtonsProps = {
  likeCallback: () => void;
  dislikeCallback: () => void;
};

export default function SwipeButtons({
  likeCallback,
  dislikeCallback,
}: SwipeButtonsProps) {
  return (
    <div className="flex w-full pb-4 absolute bottom-0">
      <div className="w-full max-w-[100%] flex justify-between px-4">
        <IconButton
          sx={{
            backgroundColor: 'black',
            color: 'white',
            ':hover': {
              backgroundColor: 'white',
              color: 'red',
            },
          }}
          aria-label="like button"
          data-testid="like-button"
          onClick={likeCallback}
        >
          <FavoriteIcon />
        </IconButton>
        <IconButton
          sx={{
            backgroundColor: 'black',
            color: 'white',
            ':hover': {
              backgroundColor: 'white',
              color: 'red',
            },
          }}
          data-testid="dislike-button"
          onClick={dislikeCallback}
        >
          <ClearIcon />
        </IconButton>
      </div>
    </div>
  );
}
