import { Link } from 'react-router'
import hero_left from '../../assets/hero-left.png'
import hero_right from '../../assets/hero-right.png'
import hero_top from '../../assets/hero-top.png'
import hero_bottom from '../../assets/hero-bottom.png'
import Button from '../Button'

const Hero = () => {
  return (
    <section>
      <div className="container">
        <div className='grid grid-cols-[1fr_426px_1fr] gap-9 min-h-[756px]'>
          {/* 01 */}
          <div className='bg-[#E0E0E0] flex justify-center items-end rounded-[10px] overflow-hidden'>
            <img src={hero_left} alt="image" />
          </div>

          {/* 02 */}
          <div className='flex flex-col gap-9 justify-between'>
            <div className='bg-[#E0E0E0] flex justify-center items-end rounded-[10px] overflow-hidden'>
              <img src={hero_top} alt="image" />
            </div>
            <div className='text-center'>
              <h1 className='text-center'>
                <span className='block uppercase text-[#484848] font-poppins text-[91px] font-semibold leading-none tracking-[-4%]'>UltIMATE</span>
                <span className='block uppercase text-text font-poppins text-[187px] font-semibold outline-text'>Sale</span>
              </h1>
              <p className='block uppercase text-text font-poppins text-[20px] tracking-[10%] pb-5'>NEW COLLECTION</p>

              <Button Tagname={Link} to="/shop" className={"bg-black text-white duration-300 px-15 py-5"}>Shop Now</Button>
            </div>
            <div className='bg-[#E0E0E0] flex justify-center items-end rounded-[10px] overflow-hidden'>
              <img src={hero_bottom} alt="image" />
            </div>
          </div>
          

          {/* 03 */}
          <div className='bg-[#E0E0E0] flex justify-center items-end rounded-[10px] overflow-hidden'>
            <img src={hero_right} alt="image" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero