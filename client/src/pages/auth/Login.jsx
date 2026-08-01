import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/img/logo.png";
import routes from "../../route/route";
import { AuthContext } from "../../../context/AuthContext";

const Login = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [formError, setFormError] = useState({
        isError: false,
        msg: [],
    });

    const { login } = useContext(AuthContext);

    const loginHandler = (e) => {
        e.preventDefault();



        const errors = [];

        if (!formData.username.trim()) {
            errors.push("SafeSay ID or Username is required.");
        }

        if (!formData.password.trim()) {
            errors.push("Password is required.");
        }

        if (errors.length > 0) {
            setFormError({
                isError: true,
                msg: errors,
            });
            return;
        }

        login('login', formData)

        setFormError({
            isError: false,
            msg: [],
        });

        setFormData({
            username: "",
            password: "",
        });


    };

    return (
        <>

            <div className="flex min-h-screen items-center justify-center bg-[#F8F9FC]">

                <div
                    className="
      flex min-h-screen w-full flex-col justify-center
      bg-white px-6 py-8
      sm:px-8
      md:min-h-0 md:max-w-md
      md:rounded-3xl md:border md:border-gray-200
      md:p-8 md:shadow-sm
    "
                >
                    <div className="text-center">

                        <img
                            src={logo}
                            alt="SafeSay"
                            className="mx-auto h-14 w-14 rounded-full"
                        />

                        <h1 className="mt-5 text-2xl font-semibold text-gray-900">
                            Welcome Back
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Sign in to continue your secure conversations.
                        </p>

                        {formError.isError && formError.msg.length > 0 && (
                            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4">
                                <ul className="list-disc space-y-1 pl-5 text-sm text-left text-red-600">
                                    {formError.msg.map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                    </div>

                    {/* Form */}
                    <form
                        onSubmit={loginHandler}
                        className="mt-8 space-y-4"
                    >

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                SafeSay ID or Username
                            </label>

                            <input
                                type="text"
                                autoComplete="username"
                                placeholder="e.g. USR000001 or @rahuljiara"
                                value={formData.username}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        username: e.target.value,
                                    })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Password
                            </label>

                            <input
                                type="password"
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        password: e.target.value,
                                    })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <div className="flex justify-end">
                            <Link
                                to={routes.forgotPassword}
                                className="text-sm font-medium text-[#5C6BFF] hover:text-[#4F5DF2]"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-2xl bg-[#5C6BFF] py-2.5 text-sm font-medium text-white transition hover:bg-[#4F5DF2]"
                        >
                            Sign In
                        </button>

                    </form>

                    {/* Footer */}
                    <div className="mt-8 border-t border-gray-200 pt-6 text-center">

                        <p className="text-sm text-gray-500">
                            Don't have an account?
                        </p>

                        <Link
                            to={routes.signup}
                            className="mt-2 inline-block text-sm font-medium text-[#5C6BFF] hover:text-[#4F5DF2]"
                        >
                            Create Account
                        </Link>

                    </div>
                </div>

            </div>
        </>
    );
};

export default Login;