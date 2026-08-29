import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import InputField from '../components/InputField';
import { Link } from 'react-router';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailErrorMsg, setEmailErrorMsg] = useState('');
  const navigate = useNavigate();

  const validateEmail = (emailValue) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      setEmailErrorMsg('Please enter a valid email address.');
    } else {
      setEmailErrorMsg('');
    }
  };

  const handleChangeEmail = (e) => {
    validateEmail(e.target.value);
    setEmail(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // verify data
    alert('Registration successful!');
    navigate('/login');
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Register your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <InputField
              label="Email address"
              type="email"
              value={email}
              handleOnChange={handleChangeEmail}
              errorMsg={emailErrorMsg}
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              handleOnChange={handleChangePassword}
              errorMsg=""
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              handleOnChange={handleChangePassword}
              errorMsg=""
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              handleOnChange={handleChangePassword}
              errorMsg=""
            />
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Register
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Not a member?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Sign in now
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
