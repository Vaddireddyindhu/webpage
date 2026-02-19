

const Footer = () => {
    return (
        <div className="  bg-gray-900 w-full   py-10  px-5 flex   justify-between cursor-pointer text-white">


            <div>

                <h1 className="font-bold mb-3">Information</h1>
                <div className="text-gray-400 space-y-2">
                    <p>About Us</p>
                    <p>My Orders</p>
                    <p>Terms & conditions</p>
                    <p>Returns & Exchange</p>
                </div>
            </div>

            <div>

                <h1 className="font-bold mb-3">Customer Care</h1>
                <div className="text-gray-400 space-y-2">
                    <p>Clothing</p>
                    <p>Shoes</p>
                    <p>Handbag</p>
                    <p>Accessories</p>
                </div>
            </div>
            <div>

                <h1 className="text-5xl  text-amber-50 " >Contact Us </h1>
                <h4 className="text-white mt-3 ml-">+6305130329</h4>
                <h4 className="text-white mt-2 ml-">Vaddireddyindhu1@gmail.com</h4>
                <div className="flex flex-row gap-5 mt-3">

                    <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
                        <img src="https://cdn.iconscout.com/icon/free/png-512/free-linkedin-icon-svg-download-png-189774.png?f=webp&w=512" alt="LinkedIn logo, blue and white, links to LinkedIn profile" className="w-8 h-8 " />
                    </a>

                    <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
                        <img src="https://cdn.iconscout.com/icon/free/png-512/free-facebook-logo-icon-svg-download-png-1350125.png?f=webp&w=512" alt="Facebook logo, blue and white, links to Facebook profile" className="w-8 h-8" />
                    </a>
                    <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
                        <img src="https://cdn.iconscout.com/icon/free/png-512/free-instagram-logo-icon-svg-download-png-721958.png?f=webp&w=512" alt="Instagram logo, multicolor, links to Instagram profile" className="w-8 h-8" />
                    </a>
                </div>




            </div>


        </div>
    )
}
export default Footer;