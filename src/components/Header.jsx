import { Heart, Menu, Search } from "lucide-react"

const Header = () => {
    return (
        <header className="px-10 sm:px-20 top-10 sticky z-100 translation-hover">
            <div className="flex max-w-7xl justify-between items-center">
                <div className="text-xl max-w-2xl gap-4 font-mono items-start md:flex hidden">
                    <h2 className="text-white shadow-2xl drop-shadow-2xl inline-block hover:text-white/50 cursor-pointer transition-text hover:translate-y-2 duration-500">Recipe</h2>
                    <h2 className="text-white shadow-2xl drop-shadow-2xl inline-block hover:text-white/50 cursor-pointer transition-text hover:translate-y-2 duration-500">MeetMaya</h2>
                    <h2 className="text-white shadow-2xl drop-shadow-2xl inline-block hover:text-white/50 cursor-pointer transition-text hover:translate-y-2 duration-500">OurCompany</h2>
                    <h2 className="text-white shadow-2xl drop-shadow-2xl hover:text-white/50 cursor-pointer transition-all hover:translate-y-2 duration-500">Shop</h2>
                    {/* <h2 className="text-white shadow-2xl drop-shadow-2xl hover:text-white/50 cursor-pointer transition-all hover:text-lg  duration-500">Knowledge</h2> */}
                </div>
                <div className="flex justify-between items-center mx-0">
                    <img src="/image.png" alt="" className="w-20 md:w-20" />
                </div>

                <div className="flex items-center space-x-5 font-semibold shadow-2xl">
                    <span className="md:hidden hover:-translate-y-2 duration-300 transition-all bg-white text-black p-2 md:p-4 rounded-full inline-flex sm:block">
                        <Menu size={20} />
                    </span>
                    <span className="md:block hover:-translate-y-2 duration-300 transition-all bg-white text-black p-2 md:p-4 rounded-full inline-flex sm:block">
                        <Search size={20} />
                    </span>
                    <span className="md:block hover:-translate-y-2 duration-300 transition-all bg-white text-black p-2 md:p-4 rounded-full inline-flex sm:block">
                        <Heart size={20} />
                    </span>
                    <span className="md:block hover:-translate-y-2 duration-300 transition-all bg-white text-black p-2 md:p-4 rounded-full hidden">
                        <Menu size={20} />
                    </span>
                </div>
            </div>
        </header>
    )
}

export default Header