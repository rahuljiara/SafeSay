import { Routes, Route } from 'react-router-dom'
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

const App = () => {
  return (
    <div className="bg-[#F8F9FC] text-gray-900">
      <Routes>
        <Route path={routes.login} element={<Login />} />
        <Route path={routes.signup} element={<Signup />} />
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.userChat} element={<UserChat />} />
        <Route path={routes.newChat} element={<NewConversation />} />
        <Route path={routes.settings} element={<Settings />} />
        <Route path={routes.myProfile} element={<MyProfile />} />
        <Route path={routes.userProfile} element={<UserProfile />} />
        <Route path={routes.accountDeleted} element={<AccountDeleted />} />
        <Route path={routes.deleteConfirmation} element={<DeleteConfirmation />} />
      </Routes>
    </div>
  )
}

export default App
