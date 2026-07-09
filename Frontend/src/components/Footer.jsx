import React from 'react'
import { assets } from '../assets/assets/assets_frontend/assets'

const Footer = () => {
  return (
    <div className="mt-10 border-t border-gray-400 bg-white px-6 py-10 md:px-10 lg:px-16">
      <div className="mx-auto flex flex-col gap-8 md:flex-row md:justify-between">
        {/*-------Left Section-------*/}
        <div className="max-w-md">
          <img src={assets.logo} alt="Prescripto logo" className="mb-5 h-9 w-auto" />
          <p className="text-sm leading-5 text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>

        {/*-------Center Section-------*/}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-800">Company</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/*-------Right Section-------*/}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-800">Get in touch</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>+1-212-456-7890</li>
            <li>prescripto123@gmail.com</li>
          </ul>
        </div>
      </div>
      
    </div>
  )
}

export default Footer