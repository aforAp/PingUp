import React, { useState } from 'react'
import { dummyUserData } from '../assets/assets'
import { Pencil } from 'lucide-react';
import { ProfileModelOuter,CancelButtonModal, ProfileCoverImageButton, ProfilePencilIcon, SaveChangesButton } from './Tailwind';
const ProfileModal = ({ setShowEdit }) => {
    const user = dummyUserData;
    const [editForm, setEditForm] = useState({
        username: user.username,
        bio: user.bio,
        location: user.location,
        profile_picture: null,
        cover_photo: null,
        full_name: user.full_name,
    });

    const handleSaveProfile = async (e) => {
        e.preventDefault();

    }
  return (
    <div className='no-scrollbar fixed top-0 bottom-0 left-0 right-0 z-110 h-screen overflow-y-scroll bg-black/50'>
      <div className='max-w-2xl sm:py-6 mx-auto'>
        <div className='bg-white rounded-lg shadow p-6'>
            <h1 className='text-2xl font-bold text-gray-900 mb-6'>Edit Profile</h1>
            <form onSubmit={handleSaveProfile} className='space-y-4'>
                <div className='flex flex-col items-start gap-3'>
                    <label htmlFor="profile_picture" className='block text-sm font-medium text-gray-700 mb-1'>

Profile Picture
<input hidden type="file" accept="image/*" id="profile_picture" className='w-full p-3 border border-gray-200 rounded-lg' onChange={(e) => setEditForm({
    ...editForm, profile_picture: e.target.files[0]
})}/>
<div className="group/profile relative">
<img src={editForm.profile_picture ? URL.createObjectURL(editForm.profile_picture) : user.profile_picture} alt="" className="w-24 h-24 rounded-full object-cover mt-2" />
<div className={ProfileModelOuter}>
  <Pencil className='w-5 h-5 text-white'/>
</div>
</div>
                    </label>
                    </div>
      {/*Cover Photo */}
      <div className='flex flex-col items-start gap-3'>
        <label htmlFor='cover_photo' className='block text-sm font-medium text-gray-700 mb-1'>
          Cover Photo
         <input hidden type="file" accept="image/*" id="cover_photo" className='w-full p-3 border border-gray-200 rounded-lg' onChange={(e) => setEditForm({
    ...editForm, cover_photo: e.target.files[0]
})}/>
<div className='group/cover relative'>
{/* group only the tailwind css property cover is not a tailwind to difference it from other gorup hover we are using that */}
  <img className={ProfileCoverImageButton} src={editForm.cover_photo ? URL.createObjectURL(editForm.cover_photo) : user.cover_photo} alt="" />
<div className={ProfilePencilIcon}>
  <Pencil className='w-5 h-5 text-white' />
</div>
</div>
</label>
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
          Name
        </label>
        <input type="text" className='w-full p-3 border border-gray-200 rounded-lg' placeholder='please enter your full name' onChange={(e) => setEditForm({
          ...editForm, full_name: e.target.value
        })} value={editForm.full_name}/>
      </div>
       <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
         Username
        </label>
        <input type="text" className='w-full p-3 border border-gray-200 rounded-lg' placeholder='please enter your user name' onChange={(e) => setEditForm({
          ...editForm, username: e.target.value
        })} value={editForm.username}/>
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
         Bio
        </label>
        <textarea rows={3} className='w-full p-3 border border-gray-200 rounded-lg' placeholder='please enter a short bio' onChange={(e) => setEditForm({
          ...editForm, bio: e.target.value
        })} value={editForm.bio}/>
      </div>
       <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
         Location
        </label>
        <input type="text" className='w-full p-3 border border-gray-200 rounded-lg' placeholder='please enter your location' onChange={(e) => setEditForm({
          ...editForm, location: e.target.value
        })} value={editForm.location}/>
      </div>
      <div className='flex justify-end space-x-3 pt-6'>
        <button type="button" onClick={() => setShowEdit(false)} className={CancelButtonModal}>Cancel</button>
        <button type="submit" className={SaveChangesButton}>Save Changes</button>
      </div>
            </form>
        </div>
      </div>
    </div>
  )
}

export default ProfileModal
