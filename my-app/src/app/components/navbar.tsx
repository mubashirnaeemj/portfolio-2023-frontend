import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return(
        <div className='sticky top-0 z-50'>
            <header className="text-gray-400 bg-gray-700 body-font">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center text-white mb-4 md:mb-0">
      <svg xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      stroke="currentColor" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth="2" 
      className="w-10 h-10 text-white p-2 bg-blue-500 rounded-full" 
      viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
      <span className="ml-3 text-xl">MUBASHIR</span>
    </a>
    <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
      <Link href={'/'} className="mr-5 hover:text-white">Home</Link>
      <Link href={''} className="mr-5 hover:text-white">About</Link>
      <Link href={'#skills'} className="mr-5 hover:text-white">Skills</Link>
      <Link href={'#projects'} className="mr-5 hover:text-white">Projects</Link>
      <Link href={'#Contact'} className="mr-5 hover:text-white">Contacts</Link>
    </nav>
    <button className="inline-flex items-center bg-gray-800 border-0 py-1 px-3 
    focus:outline-none hover:bg-gray-700 rounded text-base mt-4 md:mt-0">
        Let's Talk
      <svg fill="none" 
      stroke="currentColor" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth="2" 
      className="w-4 h-4 ml-1" 
      viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    </button>
  </div>
</header>
        </div>
    )
}
export default Navbar

// import Link from 'next/link';
// import React from 'react';

// const Navbar = () => {
//   return (
//     <div className='sticky top-0 z-50 shadow-md'>
//       <header className="bg-gradient-to-r from-blue-600 to-purple-500 text-white body-font">
//         <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
//           <Link href={'/'} className="flex title-font font-bold items-center text-white mb-4 md:mb-0">
//             {/* Wrap the SVG and text within a single div */}
//             <div className="flex items-center">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 className="w-10 h-10 text-white p-2 bg-teal-400 rounded-full"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
//               </svg>
//               <span className="ml-3 text-xl font-bold">MUBASHIR</span>
//             </div>
//           </Link>
//           <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
//             <Link href={'/'} className="mr-5 hover:text-teal-200 font-semibold">Home</Link>
//             <Link href={'/about'} className="mr-5 hover:text-teal-200 font-semibold">About</Link>
//             <Link href={'#skills'} className="mr-5 hover:text-teal-200 font-semibold">Skills</Link>
//             <Link href={'#projects'} className="mr-5 hover:text-teal-200 font-semibold">Projects</Link>
//             <Link href={'#Contact'} className="mr-5 hover:text-teal-200 font-semibold">Contacts</Link>
//           </nav>
//           <button className="inline-flex items-center bg-indigo-500 border-0 py-2 px-4
//            focus:outline-none hover:bg-indigo-600 rounded text-base mt-4 md:mt-0 font-bold text-white shadow-sm">
//             Let's Talk
//             <svg
//               fill="none"
//               stroke="currentColor"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               className="w-4 h-4 ml-1"
//               viewBox="0 0 24 24"
//             >
//               <path d="M5 12h14M12 5l7 7-7 7"></path>
//             </svg>
//           </button>
//         </div>
//       </header>
//     </div>
//   );
// };

// export default Navbar;