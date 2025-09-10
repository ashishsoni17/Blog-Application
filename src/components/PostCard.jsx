import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full border-gray-200 border-1 rounded-xl p-4'>
            <div className='bg-white rounded-xl shadow-lg overflow-hidden 
                    transition-all duration-300 ease-in-out 
                    hover:shadow-2xl hover:-translate-y-1'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
                className='w-full h-48 object-contain' />
            </div>
            <h2
            className='text-2xl font-bold text-charcoal'
            >{title}</h2>
        </div>
    </Link>
  )
}

export default PostCard