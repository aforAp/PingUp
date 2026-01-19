import {clsx} from 'clsx';
export const SideBarButton = clsx('flex items-center justify-center gap-2 py-2.5 mt-6 mx-6 rounded-lg bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95 transition text-white cursor-pointer')
export const SideBars = clsx('absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden');
export const Logins = clsx('text-3xl md:text-6xl md:pb-2 font-bold bg-gradient-to-r from-indigo-950 to-indigo-800 bg-clip-text text-transparent');
export const Feeds = clsx('h-full overflow-scroll no-scrollbar py-10 xl:pr-5 flex items-top justify-center xl:gap-8');
export const StoriesBars = clsx('w-screen sm:w-[calc(100vw-240px)] lg:max-w-2xl no-scrollbar overflow-x-auto px-4');
export const StoryCard = clsx('rounded-lg shadow-sm min-w-30 max-w-30 max-h-40 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white');
export const StoriesList = clsx('relative rounded-lg shadow min-w-30 max-h-40 cursor-pointer hover:shadow-lg transition-all duration-200 bg-gradient-to-b from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95');
export const StoryModalOuter = clsx('fixed flex inset-0 z-110 min-h-screen bg-black/80 backdrop-blur text-white items-center justify-center p-4');
export const CreateStoryButton = clsx('flex items-center justify-center gap-2 text-white py-3 mt-4 w-full rounded bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-95 transition cursor-pointer');
export const RecentMessages = clsx('bg-white max-w-xs mt-4 p-4 min-h-20 rounded-md shadow text-xs text-slate-800');
export const UnseenMessages = clsx('bg-indigo-500 text-white w-4 h-4 flex items-center justify-center rounded-full text-[10px]');