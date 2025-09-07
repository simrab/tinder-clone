import { EmptyState } from '@/components/empty-state/EmptyState';
import { Suspense, useEffect } from 'react';
import { useStore } from 'zustand';
import PickCardList from '../components/card/PickerCardList';
import { Loader } from '../components/loader/Loader';
import useFetchData from '../hooks/use-fetch';
import Layout from '../layout/Layout';
import {
  filterCardData,
  getCardDataFromUser,
  getUsersApiParams,
  postMatchApiParams,
} from '../services/user.service';
import { useUsersStore } from '../state/users.state';
import {
  Evaluations,
  type CardData,
  type EvaluateStatus,
} from '../types/card.type';
import type { User } from '../types/user.type';

export default function Home() {
  const {
    data,
    status,
    fetch: getUsers,
  } = useFetchData<User[]>(getUsersApiParams());
  const { fetch: addMatch } = useFetchData<unknown, User>(postMatchApiParams());
  const users = useStore(useUsersStore, (state) => state.currentUsers);
  const updateUsers = useStore(
    useUsersStore,
    (state) => state.updateCurrentUsers
  );
  function setProfilePreferences(
    userSelected: CardData,
    evaluateStatus: EvaluateStatus
  ) {
    if (evaluateStatus === Evaluations.GOOD) {
      const matchUser = users.find((user) => user.id.value === userSelected.id);
      if (matchUser) {
        addMatch(matchUser);
      }
    }
    const usersFiltered = filterCardData(users, userSelected.id);
    updateUsers([...usersFiltered]);
  }

  function getMore() {
    getUsers();
    if (data) {
      updateUsers([...users, ...data]);
    }
  }

  useEffect(() => {
    if (data) {
      updateUsers(data);
    }
  }, [data, updateUsers]);

  return (
    <>
      <Layout className="overflow-hidden select-none flex flex-col">
        <Loader isLoading={status === 'loading'} />
        <Suspense fallback={<Loader isLoading={true} />}></Suspense>
        {status === 'success' && users.length > 0 && (
          <PickCardList
            cardList={users ? getCardDataFromUser(users) : []}
            onEvaluate={(user, evaluateStatus) => {
              setProfilePreferences(user, evaluateStatus);
            }}
          />
        )}
        {status === 'success' && users.length === 0 && (
          <EmptyState getMore={getMore} />
        )}
      </Layout>
    </>
  );
}
