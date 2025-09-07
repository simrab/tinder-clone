import { Loader } from '@/components/loader/Loader';
import useFetchData from '@/hooks/use-fetch';
import Layout from '@/layout/Layout';
import { getMatchesApiParams } from '@/services/user.service';
import type { User } from '@/types/user.type';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import * as React from 'react';

export default function Matches() {
  const { data, status } = useFetchData<User[]>(getMatchesApiParams());

  return (
    <Layout className="overflow-auto bg-gradient-to-r bg-white">
      <Loader isLoading={status === 'loading'} />
      {status === 'success' && data && data.length > 0 && (
        <List
          data-testid="match-list"
          sx={{
            width: '100%',
            bgcolor: 'white',
            height: '100%',
          }}
        >
          {data?.map((user) => (
            <React.Fragment key={user.id.value}>
              <ListItem alignItems="flex-start" data-testid="match-item">
                <ListItemAvatar>
                  <Avatar
                    data-testid="match-avatar"
                    alt={user.name.first + user.name.last}
                    src={user.picture.thumbnail}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <React.Fragment>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: 'text.primary', display: 'inline' }}
                      >
                        {user.name.first}, {user.name.last}
                      </Typography>
                    </React.Fragment>
                  }
                  secondary={
                    <React.Fragment>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: 'text.secondary', display: 'inline' }}
                      >
                        {user.email}
                      </Typography>
                    </React.Fragment>
                  }
                />
              </ListItem>
              <Divider variant="inset" component="li" />
            </React.Fragment>
          ))}
        </List>
      )}
      {status === 'success' && data?.length === 0 && (
        <div
          className="flex justify-center items-center h-full w-full text-black"
          data-testid="no-matches"
        >
          No matches yet
        </div>
      )}
      {status === 'error' && (
        <div className="flex flex-col items-center justify-center h-full">
          <p className="text-black text-lg" data-testid="error-message">
            Something went wrong
          </p>
        </div>
      )}
    </Layout>
  );
}
