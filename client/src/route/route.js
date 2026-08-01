const routes = {
    home: "/",
    userChat: "/chat/:username",
    newChat: "/new-chat",
    myProfile: "/my-profile",
    updateProfile: "/update-profile",
    userProfile: "/:username/profile",

    // Auth
    login: "/auth/login",
    signup: "/auth/signup",
    changePassword: "/auth/change-password",
    logout: "/logout",

    // Settings
    settings: "/settings",
    accountDeleted: "/settings/account-deleted",
    deleteConfirmation: "/settings/delete-confirmation",
    deleteAllConversations: "/settings/delete-all-conversations"
}
export default routes