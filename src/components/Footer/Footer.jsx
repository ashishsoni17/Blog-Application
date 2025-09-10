import { useSelector } from 'react-redux'
import {FaLinkedin,FaGithub,FaEnvelope,FaInstagram} from 'react-icons/fa'

function Footer() {

  const status = useSelector((state) => state.auth.status);

  return status ? (
    <footer className='container mx-auto px-6 py-8 mt-16 border-t border-slate-300 bg-slate-100'>

    <div className='flex flex-col sm:flex-row justify-between items-center gap-6'>

      <div className='items-center sm:text-left'>
        <p className='text-sm sm:text-base'>Design and Developed by Ashish Soni </p>
      </div>


      <div className='flex flex-col items-center'>
          <h2 className='text-base font-semibold'>FIND ME ON </h2>
          <h3 className='text-sm'>
            Feel free to <span className='text-sky-500 font-semibold'>connect</span> with me
          </h3>

          <div className='flex justify-between items-center gap-4 mt-2 text-xl'>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin className="hover:text-sky-400 cursor-pointer" />
            </a>
            <a href="https://www.instagram.com/your-profile" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram className="hover:text-sky-400 cursor-pointer" />
            </a>
            <a href="mailto:your.email@example.com" aria-label="Email">
              <FaEnvelope className="hover:text-sky-400 cursor-pointer" />
            </a>
            <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub className="hover:text-sky-400 cursor-pointer" />
            </a>
          </div>

      </div>


    </div>

    </footer> 
  ): "";
}

export default Footer