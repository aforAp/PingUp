import React, { useEffect, useState } from 'react'
import { dummyStoriesData } from '../assets/assets';
import { StoriesBars, StoryCard, StoriesList } from './Tailwind';
import { Plus } from 'lucide-react';
import moment from 'moment';
import StoryModel from './StoryModel';
import StoryViewer from './StoryViewer';
const StoriesBar = () => {
  const [stories, setStories] = useState([]);
const [showModal, setShowModal] = useState(false);
const [viewStory, setViewStory] = useState(null);
  const fetchStories = async () => {

    setStories(dummyStoriesData);
  }

  useEffect(() => {
    fetchStories()
  }, []);

  return (
    <div className={StoriesBars}>
      <div className='flex gap-4 pb-5'>
          {/*Add Story Card */}
          <div onClick={() => setShowModal(true)} className={StoryCard}>
             <div className='h-full flex flex-col items-center justify-center p-4'>
              <div className='size-10 bg-indigo-500 rounded-full flex items-center justify-center mb-3'>

              <Plus className='w-5 h-5 text-white'/>
      
              </div>
             <p className='text-sm font-medium text-slate-700 text-center'>Create Story</p>
             </div>
          </div>
         {/*Story Cards */}
         {
          stories.map((story, index) => (
            <div onClick={() => setViewStory(story)} key={index} className={StoriesList}>
              <img src={story.user.profile_picture} alt="" className='absolute size-8 top-3 left-3 z-10 rounded-full ring ring-gray-100 shadow' />
               <p className='absolute top-18 left-3 text-white/60 text-sm truncate max-w-24'>{story.content}</p>
               <p className='text-white absolute bottom-1 right-2 z-10 text-xs'>{moment(story.createdAt).fromNow()}</p>
               {
                story.media_type !== 'text' && (
                  <div className='absolute inset-0 z-1 rounded-lg bg-black overflow-hidden'>
                {
                story.media_type === "image" ? <img src={story.media_url} alt="" className='h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80'/>
                : <video scr={story.media_url} className='h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80'/>
               }
               </div>
                )
               }
               
              </div>
          ))
         }
        
      </div>
      {/*Add story modal */}
      {showModal && <StoryModel setShowModal={setShowModal} fetchStories={fetchStories}/>}
      {/*View Story Model*/}
     {viewStory && <StoryViewer viewStory={viewStory} setViewStory={setViewStory} />}
    </div>  
  )
}

export default StoriesBar;
