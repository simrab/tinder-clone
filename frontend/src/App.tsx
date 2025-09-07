import './App.css';
import { NotificationToast } from './components/notifcation/NotificationToast';
import { LoggedInRouter } from './navigation/Navigation';

function App() {
  return (
    <>
      <LoggedInRouter />
      <NotificationToast />
    </>
  );
}

export default App;
