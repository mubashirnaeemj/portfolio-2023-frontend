"use client";
import react from 'react';
import Image from 'next/image';
import Typewriter from 'typewriter-effect';
import Link from 'next/link';

export default function Hero () {
    return( 
    <div><section className="text-gray-600 body-font bg-center">
    <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
      <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
          I'm Mubashir Naeem
          <br className="hidden lg:inline-block" />
        <Typewriter
            options={{
            strings: ['AI Automation Engineer',
            'web developer',
            'Software developer',
            'Data Analysis'
          ],
             autoStart: true,
             loop: true,
            }}
        />
        </h1>
        <div className='w-[100px] h-[2px] bg-blue-700'></div>
        <p className="mb-8 leading-relaxed">
        Creative and technically adept final-semester BSAI student with a passion for web development using
 Next.js, TypeScript, and Tailwind CSS. Strong foundation in data analysis with Python and SQL, enabling
 the development of dynamic and data-rich web experiences. Eager to contribute to a team building
 cutting-edge web solutions. 
        </p>
        <div className="flex justify-center">
          <Link href='#Contact'>
          <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
            Contact
          </button>
          </Link>
        </div>
      </div>
      <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
        <Image
          className="object-cover object-center rounded mx-auto w-[20rem]"
          alt="hero"
          width={500}
          height={500}
          src={require('../../../public/WhatsApp Image 2023-09-25 at 13.21.38.jpg')}
        />
      </div>
    </div>
  </section>
  </div>
    )
}
