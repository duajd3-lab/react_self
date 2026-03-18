import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import '../Slide.scss';



function SlideText() {
  return (
    <>
      <Swiper
        slidesPerView={1.5}
        spaceBetween={0}
        centeredSlides={true}
        initialSlide={1}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className='img-wrap'>
            <img src="/imgs/Rectangle2.png" alt="" />
            <div className='text'>
              <span>Rivers</span>
              <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ma</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='img-wrap'>
            <img src="/imgs/Rectangle1.png" alt="" />
            <div className='text'>
              <span>Beautiful Flowers</span>
              <p>Lorem ipsum dolor sit amet consectetur. Purus ultrices etiam etiam amet volutpat nullam.
                Aliquam fringilla volutpat magna rhoncus tellus <br />  purus interdum.
                Quis adipiscing in rhoncus adipiscing dui suspendisse pulvinar.
                Mi diam egestas laoreet risus diam.</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='img-wrap'>
            <img src="/imgs/Rectangle3.png" alt="" />
            <div className='text'>
              <span>Mountains</span>
              <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ma.</p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default SlideText