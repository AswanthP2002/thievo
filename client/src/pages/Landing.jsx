import thievoLogo from '../../public/king-lui-thievo.png'


export default function LandingPage(){
    return(
        <div className="w-full min-h-screen bg-green-200">
            <div className="w-full h-screen flex flex-col justify-center items-centerflex-col items-center">
                
                <img className='w-50' src={thievoLogo} alt="" />
                <p className="font-bold text-4xl">Thievo</p>
                <p className="!mt-2 text-sm text-gray">Welcome to the world of King luie 🫅and his homies ❤️</p>
                <div className="actions !mt-4 flex gap-8">
                    <button className="bg-gradient-to-br from-green-600 to-blue-200 rounded !px-5 !py-2 cursor-pointer hover:text-white hover:-translate-y-1 transition-all ease-in-out hover:shadow-lg">Create a room</button>
                    <button className="bg-gradient-to-br from-blue-600 to-green-200 rounded !px-5 !py-2 cursor-pointer hover:text-white hover:-translate-y-1 transition-all ease-in-out hover:shadow-lg">Join a room</button>
                </div>
            </div>
        </div>
    )
}