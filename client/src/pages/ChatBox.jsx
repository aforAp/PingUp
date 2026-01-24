import React, { useRef, useState, useEffect } from 'react'
import { dummyMessagesData, dummyUserData } from '../assets/assets.js'
import { ChatBox as CSSChatBox, TextInputChat, SendMessageButton } from '../components/Tailwind';
import { Image, ImageIcon, Send, SendHorizonal } from 'lucide-react';
const ChatBox = () => {
  const messages = dummyMessagesData;
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [user, setUser]= useState(dummyUserData);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {

  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  })
  return user && (
    <div className='flex flex-col h-screen'>
      <div className={CSSChatBox}>
        <img scr={user.profile_picture} alt="" className='size-8 rounded-full' />
 <div>

      <p className='font-medium'>
        {user.full_name}
      </p>

      <p className='text-sm text-gray-500 mt-1.5'>
        @{user.username}
      </p>
      </div>
      </div>
     <div className='p-5 md:px-10 h-full overflow-y-scroll'>
      <div className='sapce-y-4 max-w-4xl mx-auto'>
        {
          messages.toSorted((a, b) => new Date(a.createdAt) - new Date(b.createdAt)).map((message, index) => (
            <div key={index} className={`flex flex-col ${message.to_user_id !== user._id ? 'items-start' : 'items-end'}`}>
              <div className={`p-2 max-w-sm mt-2 bg-white text-slate-700 rounded-lg shadow ${message.to_user_id !== user._id ? 'rounded-bl-none' : 'rounded-br-none'}`}>

               {
                message.message_type === 'image' && <img src={message.media_url} className='w-full max-w-sm rounded-lg mb-1' alt="" />
               }
                <p>{message.text}</p>
              </div>
            </div>
          ))
        }
        <div ref={messagesEndRef} />
     </div>
    </div>
    <div className="px-4">
      <div className={TextInputChat}>
        <input type="text" className='flex-1 outline-none text-slate-700' placeholder="Type a message...." onKeyDown={e => e.key === "Enter" && sendMessage()} onChange={(e) => setText(e.target.value)} value={text} />
        <label htmlFor="image">
         {
          image ? <img src={URL.createObjectURL(image)} className='h-8 rounded' alt="" /> : <ImageIcon className='size-7 text-gray-400 cursor-pointer'/>
         }
          <input type="file" id="image" accept="image/*" hidden onChange={(e) => setImage(e.target.files[0])} />
      {/* hidden which hide the file name */}
        </label>
        <button className={SendMessageButton} onClick={sendMessage}>
          <SendHorizonal size={18}/>
        </button>
</div>
    </div>
    </div>
  )
}

export default ChatBox
