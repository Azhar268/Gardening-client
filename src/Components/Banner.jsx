
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { GiPlantRoots } from "react-icons/gi";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const eventSlides = [
  {
    title: 'Urban Gardening Meetup',
    description: 'Join us for a session on composting and growing food in small spaces.',
    image: 'https://i.ibb.co/JWxGdp7X/close-up-planting-flowers-pot-min-1.jpg',
    link: '/events/urban-gardening',
  },
  {
    title: 'Hydroponics Workshop',
    description: 'Learn modern hydroponic techniques from expert growers.',
    image: 'https://i.ibb.co/Zz9zGcPm/portrait-female-male-gardener-holding-hoe-potted-plants-basket-garden-min-1.jpg',
    link: '/events/hydroponics',
  },
  {
    title: 'Community Plant Swap',
    description: 'Bring your plants and cuttings to trade with fellow gardeners.',
    image: 'https://i.ibb.co/sdz17zZY/female-male-gardener-taking-care-seedlings-crate-min-1.jpg',
    link: '/events/plant-swap',
  },
];

export default function Banner() {
  return (
    <div className="w-full h-[60vh] md:h-[75vh] lg:h-[80vh]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="h-full"
      >
        {eventSlides.map((event, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${event.image})` }}
            >
              {/* Frosty overlay */}
              <div className="bg-white/30 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-xl text-gray-800 text-center max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto shadow-lg">
                <GiPlantRoots className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-2" />
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-gray-900 drop-shadow-md tracking-tight">
                  {event.title}
                </h2>
                <p className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
                  {event.description}
                </p>
                <a
                  href={event.link}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 sm:px-6 sm:py-2 rounded-full text-sm sm:text-base transition duration-300 ease-in-out"
                >
                  Learn More
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
