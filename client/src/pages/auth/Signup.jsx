import React, { useState, useContext } from 'react'
import logo from '../../assets/img/logo.png'
import { Link } from 'react-router-dom'
import routes from '../../route/route'
import { AuthContext } from "../../../context/AuthContext";

const Signup = () => {
    const [formData, setFormData] = useState({
        displayName: "",
        username: "",
        password: "",
        confirmPassword: ""
    })

    const [formError, setFormError] = useState({
        isError: false,
        msg: []
    });

    const { login } = useContext(AuthContext);

    // Matching password
    const isPasswordMatched = () => {
        return formData.password === formData.confirmPassword
    }

    // Handle POST request
    const signupHandler = (e) => {
        e.preventDefault();

        const errors = [];

        if (!formData.displayName.trim()) {
            errors.push("Display name is required.");
        }

        if (!formData.username.trim()) {
            errors.push("Username is required.");
        }

        if (!formData.password.trim()) {
            errors.push("Password is required.");
        }

        if (formData.password !== formData.confirmPassword) {
            errors.push("Passwords do not match.");
        }

        if (errors.length > 0) {
            setFormError({
                isError: true,
                msg: errors
            });
            return;
        }

        login('signup', formData);


        setFormError({
            isError: false,
            msg: []
        });

        setFormData({
            displayName: "",
            username: "",
            password: "",
            confirmPassword: ""
        })
    };
    return (

        <>

            <div className="flex min-h-screen items-center justify-center bg-[#F8F9FC]">

                <div className="flex min-h-screen w-full flex-col justify-center bg-white px-6 py-8 sm:px-8 md:min-h-0 md:max-w-md md:rounded-3xl md:border md:border-gray-200 md:p-8 md:shadow-sm">
                    {/* Header */}
                    <div className="text-center">
                        <img
                            src={logo}
                            alt="SafeSay"
                            className="mx-auto h-14 w-14 rounded-full"
                        />

                        <h1 className="mt-5 text-2xl font-semibold text-gray-900">
                            Create Account
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Create your private identity to start secure conversations.
                        </p>
                    </div>

                    {/* Error */}
                    {formError.isError && formError.msg.length > 0 && (
                        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4">
                            <ul className="list-disc space-y-1 pl-5 text-sm text-red-600">
                                {formError.msg.map((error, index) => (
                                    <li key={index}>{error}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={signupHandler} className="mt-8 space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Display Name
                            </label>

                            <input
                                type="text"
                                placeholder="Rahul Ji Ara"
                                autoComplete="name"
                                value={formData.displayName}
                                onChange={(e) =>
                                    setFormData({ ...formData, displayName: e.target.value })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5  outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Username
                            </label>

                            <input
                                type="text"
                                placeholder="@rahuljiara"
                                autoComplete="username"
                                value={formData.username}
                                onChange={(e) =>
                                    setFormData({ ...formData, username: e.target.value })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5  outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="••••••••"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({ ...formData, password: e.target.value })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5  outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                placeholder="••••••••"
                                autoComplete="new-password"
                                value={formData.confirmPassword}
                                onChange={(e) =>
                                    setFormData({ ...formData, confirmPassword: e.target.value })
                                }
                                className="w-full rounded-2xl border border-gray-200 px-4 py-2.5 outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-2xl bg-[#5C6BFF] py-3 font-medium text-white transition hover:bg-[#4F5DF2]"
                        >
                            Create Account
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 border-t border-gray-200 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Already have an account?
                        </p>

                        <Link
                            to={routes.login}
                            className="mt-2 inline-block font-medium text-[#5C6BFF] transition hover:text-[#4F5DF2]"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>

            </div >
        </>
    )
}

export default Signup