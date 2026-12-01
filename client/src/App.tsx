import './App.css';
import { LoginPage } from './modules/LoginPage/LoginPage';
import { ProfilePage } from './modules/ProfilePage';
import { RegistrationPage } from './modules/RegistrationPage';
import { Sidebar } from './modules/Sidebar';

export const App = () => {
  return (
    <div>
      <LoginPage />
      <RegistrationPage />
      <ProfilePage />
      <Sidebar />
    </div>
  );
};
