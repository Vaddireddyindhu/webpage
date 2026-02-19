const Navbar = () => {
    return (
        <div className="min-h-screen ">




            <div className="bg-black text-white p-3 border-b-2 border-gray-300">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">


                    <select className="text-white p-1 rounded cursor-pointer">
                        <option>English</option>
                        <option>Telugu</option>
                        <option>Hindi</option>
                    </select>


                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 ">

                        <button className="cursor-pointer">Cart</button>
                        <button className="cursor-pointer">My Account</button>
                        <button className="cursor-pointer">Login</button>
                        <button className="cursor-pointer">SignUp</button>

                    </div>

                </div>

            </div>



            <div className="bg-black min-h- text-white p-3 flex gap-10 ">
                <img src=" https://i.pinimg.com/1200x/1b/fd/ed/1bfdedc4119f23872c0da313362eb78e.jpg" className=" w-10 h-10  pl-6  object-cover" />

                <button className="cursor-pointer  pl- ">
                    Home
                </button>

                <button>
                    <select className="cursor-pointer" >
                        <option>Our Store</option>
                        <option>Cloths</option>
                        <option>Mobiles</option>
                        <option></option>
                    </select>
                </button>

                <button className="cursor-pointer hover:">
                    Speaker
                </button>
                <button className="cursor-pointer">
                    Laptops
                </button>
                <input type="text" placeholder="Type.." className="bg-white text-black rounded-xl p-2 w-100 ml-70" />
            </div>
        </div>
    )
}
export default Navbar;