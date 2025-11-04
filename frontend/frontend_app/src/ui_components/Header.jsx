import banner0 from "../images/banner0.jpg"


/**
 * 
 * @returns 
 */
const Header = () => {

  //================================================
  return (
    
    <section className="w-full flex justify-center px-4 md:px-8 py-6">
      {/* 1) Home banner image */}
      <div className="max-w-5xl overflow-hidden rounded-lg shadow-lg">
        <img
          src={banner0}
          alt="Home banner"
          className="object-cover rounded-lg"
        />
      </div>
    </section>
  )
}


export default Header
