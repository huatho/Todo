import React from 'react';

export default function InputField({ label, value, type, handleOnChange, errorMsg }) {
  return (
    <div>
      <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
        {label}
      </label>
      <div className="mt-2">
        <input
          id={label.toLowerCase()}
          name={label.toLowerCase()}
          type={type}
          value={value}
          onChange={handleOnChange}
          required
          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
        />
      </div>
      <span className="text-red-500 text-sm">{errorMsg}</span>
    </div>
  );
}
