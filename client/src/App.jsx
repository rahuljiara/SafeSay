import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import UserProfile from './pages/UserProfile'
import NewConversation from './pages/NewConversation'
import Settings from './pages/Settings'
import DeleteConfirmation from './pages/DeleteConfirmation'
import AccountDeleted from './pages/AccountDeleted'
import UserChat from './pages/UserChat'
import routes from "./route/route";
import MyProfile from './pages/MyProfile'
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const App = () => {
  const { authUser } = useContext(AuthContext)

  return (
    <div className="bg-[#F8F9FC] text-gray-900">
      <Toaster position="bottom-right" />
      <Routes>
        <Route path={routes.login} element={!authUser ? <Login /> : <Navigate to={routes.home} />} />
        <Route path={routes.signup} element={!authUser ? <Signup /> : <Navigate to={routes.home} />} />
        <Route path={routes.home} element={authUser ? <HomePage /> : <Navigate to={routes.login} />} />
        <Route path={routes.userChat} element={authUser ? <UserChat /> : <Navigate to={routes.login} />} />
        <Route path={routes.newChat} element={authUser ? <NewConversation /> : <Navigate to={routes.login} />} />
        <Route path={routes.settings} element={authUser ? <Settings /> : <Navigate to={routes.login} />} />
        <Route path={routes.myProfile} element={authUser ? <MyProfile /> : <Navigate to={routes.login} />} />
        <Route path={routes.userProfile} element={authUser ? <UserProfile /> : <Navigate to={routes.login} />} />
        <Route path={routes.accountDeleted} element={authUser ? <AccountDeleted /> : <Navigate to={routes.login} />} />
        <Route path={routes.deleteConfirmation} element={authUser ? <DeleteConfirmation /> : <Navigate to={routes.login} />} />
      </Routes>
    </div>
  )
}

export default App
