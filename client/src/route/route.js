const routes = {
    home: "/",
    userChat: "/chat/:username",
    newChat: "/new-chat",
    myProfile: "/my-profile",
    userProfile: "/:username/profile",

    // Auth
    login: "/auth/login",
    signup: "/auth/signup",
    changePassword: "/auth/change-password",
    logout: "/logout",

    // Settings
    settings: "/settings",
    managePrivacy: "/settings/manage-privacy",
    manageNotifications: "/settings/manage-notifications",
    manageSecurity: "/settings/manage-security",
    manageAccount: "/settings/manage-account",
    accountDeleted: "/settings/account-deleted",
    deleteConfirmation: "/settings/delete-confirmation",
    deleteAllConversations: "/settings/delete-all-conversations"
}
export default routes