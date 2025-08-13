'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaStar, FaRegStar } from 'react-icons/fa'
const FAQ = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='border-b border-gray-300 py-3'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex justify-between items-center w-full text-left text-xl md:text-lg font-medium text-white hover:text-[#e7a559]'
      >
        {question}
        <span className='text-xl font-bold cursor-pointer'>
          {isOpen ? '-' : '+'}
        </span>
      </button>
      {isOpen && (
        <p className='text-white mt-2 text-sm md:text-base leading-relaxed'>
          {answer}
        </p>
      )}
    </div>
  )
}

const Home = () => {
  return (
    <>
      <main className='relative bg-[#0d0d0d] text-white overflow-hidden px-4 sm:px-6 md:px-12 lg:px-20 py-16 sm:py-20'>
        {/* Decorative Large Text Background */}
        <h1 className='absolute top-0 left-4 sm:left-10 text-[6rem] sm:text-[10rem] lg:text-[13rem] font-extrabold text-[#1a1a1a] opacity-20 select-none z-0 leading-none hidden sm:block'>
          DINE
        </h1>

        {/* Content Section */}
        <div className='relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16'>
          {/* Text & Button */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className='space-y-6 text-center md:text-left'
          >
            <h2 className='text-3xl sm:text-5xl lg:text-7xl font-serif font-bold leading-tight tracking-tight h2'>
              Savor the <br />
              <span className='bg-gradient-to-r from-[#b88c5a] to-[#5C4033] bg-clip-text text-transparent'>
                Sophistication
              </span>{' '}
              of Taste
            </h2>

            <p className='text-gray-400 text-base sm:text-lg md:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed'>
              Dive into an exquisite dining journey where heritage meets flavor
              — a symphony of textures, aromas, and elegant ambiance.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='group flex items-center justify-center md:justify-start gap-4 bg-[#b88c5a] hover:bg-[#a67c52] text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300 mx-auto md:mx-0'
            >
              <span className='bg-black p-3 rounded-full transition group-hover:rotate-[-20deg]'>
                <img src='/rightarrow.svg' alt='arrow' className='w-5 h-5' />
              </span>
              <span className='text-base font-semibold tracking-wide'>
                Explore Menu
              </span>
            </motion.button>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className='flex justify-center'
          >
            <div className='relative w-full sm:w-[85%] h-[50vh] sm:h-[65vh] lg:h-[70vh] rounded-2xl lg:rounded-3xl overflow-hidden'>
              <img
                src='/hero3.png'
                alt='Chef special dish'
                className='object-cover w-full h-full hover:scale-105 transition-transform duration-500'
              />
              <div className='absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white text-center py-3 text-xs sm:text-sm tracking-wide'>
                Signature Dish of the Week
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <section className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 xl:gap-40 min-h-[80vh] px-4 sm:px-8 lg:px-16 py-10'>
        {/* Text Section */}
        <div className='my-10 lg:my-20 lg:mx-0'>
          <h2 className='font-medium text-3xl sm:text-4xl lg:text-5xl tracking-wide leading-tight h2'>
            Private{' '}
            <span className='bg-gradient-to-r from-[#b88c5a] to-[#d28b69] bg-clip-text text-transparent'>
              Dining Redefined{' '}
            </span>
            : A <br /> Taste of Exclusivity
          </h2>

          {/* Content Box */}
          <div className='w-full max-w-3xl bg-white/10 my-8 rounded-2xl relative p-6 sm:p-8'>
            {/* Button */}
            <motion.button className='group flex items-center gap-4 absolute top-4 right-4 sm:right-6 bg-[#b88c5a] hover:bg-[#a67c52] text-white px-5 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg transition-all duration-300'>
              <span className='rounded-full transition'>
                <img
                  src='/arrowup.svg'
                  alt='arrow'
                  className='w-6 sm:w-8 h-6 sm:h-7'
                />
              </span>
            </motion.button>

            {/* Description */}
            <p className='text-base sm:text-lg lg:text-xl font-sans leading-relaxed'>
              Step into a world of unparalleled luxury with <br />
              <span className='bg-gradient-to-r from-[#e7a559] to-[#ffad87] bg-clip-text text-transparent'>
                Private Dining
              </span>{' '}
              experience, where{' '}
              <span className='bg-gradient-to-r from-[#e7a559] to-[#ffad87] bg-clip-text text-transparent'>
                Sophistication
              </span>{' '}
              meets exclusivity.
            </p>

            {/* Customers */}
            <div className='flex flex-wrap items-center gap-4 mt-4'>
              <span className='bg-gradient-to-r from-[#ff8800] to-[#ffe5d9] bg-clip-text text-transparent font-bold'>
                50K+ Customers
              </span>
              <div className='flex items-center gap-2'>
                <img
                  src='https://randomuser.me/api/portraits/women/44.jpg'
                  alt='user1'
                  className='w-10 h-10 rounded-full border-2 border-white'
                />
                <img
                  src='https://randomuser.me/api/portraits/men/32.jpg'
                  alt='user2'
                  className='w-10 h-10 rounded-full border-2 border-white'
                />
                <img
                  src='https://randomuser.me/api/portraits/women/65.jpg'
                  alt='user3'
                  className='w-10 h-10 rounded-full border-2 border-white'
                />
              </div>
            </div>

            {/* FAQ Box */}
            <div className='mt-8 sm:mt-12 bg-white/5 p-6 sm:p-10 rounded-2xl'>
              <h2 className='text-lg sm:text-xl font-bold text-white mb-4 font-1'>
                Frequently Asked Questions
              </h2>
              <FAQ
                question='What is included in the private dining experience?'
                answer='Our private dining includes personalized service, custom menus, and an elegant ambiance perfect for any occasion.'
              />
              <FAQ
                question='How can I make a reservation?'
                answer='You can reserve via our website or contact us directly through phone or WhatsApp for exclusive bookings.'
              />
              <FAQ
                question='Are special dietary requirements accommodated?'
                answer='Absolutely! Just let us know in advance and our chefs will tailor the menu to your preferences.'
              />
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className='flex justify-center lg:justify-start items-center'>
          <img
            className='w-full max-w-sm sm:max-w-md lg:max-w-lg object-cover rounded-2xl hover:scale-105 transition-transform duration-500'
            src='/room1.png'
            alt='Private Dining Room'
          />
        </div>
      </section>
      <div className='border border-gray-700 w-[120vh] ml-[50vh]  mt-30'></div>
      <section className='min-h-[70vh] bg-black px-5 sm:px-10 lg:px-20 py-10'>
        {/* Heading & Button */}
        <div className='head flex flex-col lg:flex-row justify-between items-center gap-5 lg:gap-0'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl my-5 tracking-wide h2 text-center lg:text-left'>
            A{' '}
            <span className='bg-gradient-to-r from-[#b88c5a] to-[#d28b69] bg-clip-text text-transparent font-bold'>
              Symphony
            </span>
            of <br className='hidden sm:block' /> Flavors Await
          </h2>

          <button className='group relative overflow-hidden px-6 sm:px-8 py-3 rounded-full font-medium text-base sm:text-lg bg-gradient-to-r from-[#b88c5a] to-[#d28b69] text-white shadow-lg hover:shadow-xl transition-all duration-300'>
            <span className='relative z-10'>View All Menu</span>
            <span className='absolute inset-0 bg-gradient-to-r from-[#d28b69] to-[#b88c5a] opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
          </button>
        </div>

        {/* Info Cards */}
        <div className='cards flex flex-col sm:flex-row justify-center gap-5 sm:gap-8 mt-10'>
          {[
            { title: 'Elite Dining Experience', desc: 'For Connoisseurs' },
            {
              title: 'Essence of Flavor',
              desc: 'Signature Selections',
              border: true
            },
            {
              title: 'Culinary Masterpieces Unveiled',
              desc: 'Artisan Creations',
              border: true
            }
          ].map((card, idx) => (
            <div
              key={idx}
              className={`bg-white/15 w-full sm:w-[40vh] p-5 text-center rounded-2xl hover:scale-105 transition-transform duration-500 ${
                card.border ? 'border-2 border-gray-600' : ''
              }`}
            >
              <h3 className='text-2xl bg-gradient-to-r from-[#b88c5a] to-[#d28b69] bg-clip-text text-transparent'>
                {card.title}
              </h3>
              <span className='font-sans text-gray-300 mt-4 block'>
                {card.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        <ul className='flex flex-wrap justify-center items-center gap-5 sm:gap-10 my-10 bg-gray-900 w-full sm:w-auto mx-auto p-3 rounded-full'>
          {['All', 'Desserts', 'Appetizers', 'Wine'].map((cat, i) => (
            <li
              key={i}
              className={`text-lg sm:text-xl h2 px-6 sm:px-8 py-1 rounded-2xl font-bold cursor-pointer ${
                cat === 'All'
                  ? 'bg-white text-black'
                  : cat === 'Desserts' || cat === 'Wine'
                  ? 'bg-gradient-to-r from-[#ff8800] to-[#ffe5d9] bg-clip-text text-transparent'
                  : 'text-white'
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>

        {/* Food Images */}
        <div className='flex flex-col lg:flex-row justify-center items-center gap-8'>
          {[
            {
              img: '/lazania.png',
              name: 'Lasagna',
              desc: 'Layers of pasta, rich meat sauce, and creamy cheese baked to perfection.'
            },
            {
              img: '/biry.png',
              name: 'Biryani',
              desc: 'Spicy layers of rice and tender meat cooked to perfection.'
            },
            {
              img: '/kabab.png',
              name: 'Kabab',
              desc: 'Juicy, smoky minced meat grilled to perfection.'
            }
          ].map((food, idx) => (
            <div
              key={idx}
              className='relative w-full sm:w-[70%] md:w-[45%] lg:w-[22vw] h-[40vh] sm:h-[48vh] rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-500'
            >
              <img
                className='h-full w-full object-cover'
                src={food.img}
                alt={food.name}
              />
              <div className='absolute bottom-0 left-0 w-full bg-black/30 text-white p-5 sm:p-8'>
                <h3 className='text-xl sm:text-2xl font-bold'>{food.name}</h3>
                <p className='text-sm sm:text-lg'>{food.desc}</p>
                <div className='flex gap-1 text-yellow-400 mt-2'>
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaRegStar />
                </div>
                <button className='text-sm sm:text-lg bg-white text-black px-3 mt-3 rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-500'>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className='border border-gray-700 w-[120vh] ml-[50vh]  mt-30'></div>
      <section className='grid grid-cols-1 lg:grid-cols-3 gap-6 items-center min-h-[80vh] bg-black px-6 sm:px-10 lg:px-20 text-white py-10'>
        {/* Left Column */}
        <div className='lg:ml-20'>
          <h3 className='font-1 text-sm text-gray-400 tracking-wide font-1'>
            Detail Menu{' '}
            <span className='inline-block w-10 h-px bg-gray-600 ml-2'></span>
          </h3>

          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 leading-tight h2'>
            A Celebration <br /> of Exquisite <br /> Flavors
          </h2>

          <h4 className='mt-6 text-lg font-semibold'>Tasting Menu</h4>
          <p className='mt-2 text-gray-300 max-w-xs leading-relaxed'>
            Immerse yourself in a culinary journey where every dish is a tribute
            to the artistry of fine dining.
          </p>

          <div className='flex items-center gap-4 mt-4'>
            <div className='flex items-center gap-1 text-white'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='currentColor'
                viewBox='0 0 24 24'
                className='w-5 h-5 text-yellow-500'
              >
                <path d='M12 .587l3.668 7.429L24 9.75l-6 5.854L19.335 24 12 20.019 4.665 24 6 15.604 0 9.75l8.332-1.734z' />
              </svg>
              <span className='text-lg'>4.9</span>
            </div>
            <span className='text-gray-500'>|</span>
            <span className='text-lg font-semibold'>$45.12</span>
          </div>

          <div className='flex items-center gap-2 mt-4 cursor-pointer hover:gap-3 transition-all duration-200'>
            <span className='underline text-gray-300'>See More</span>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='white'
              className='w-4 h-4'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M9 5l7 7-7 7'
              />
            </svg>
          </div>
        </div>

        {/* Center Column */}
        <div className='flex justify-center'>
          <img
            src='/image.png'
            alt='Signature Dish'
            className='rounded-xl shadow-lg max-h-[400px] sm:max-h-[500px] object-cover w-full sm:w-auto'
          />
        </div>

        {/* Right Column */}
        <div className='flex flex-col gap-6'>
          {[
            {
              title: 'Brunch Favorites',
              desc: 'Weekend Indulgence: A Collection of Brunch',
              img: '/food1.png'
            },
            {
              title: 'Grilled Classics',
              desc: 'Charred to Perfection: Grilled Favorites',
              img: '/food2.png'
            },
            {
              title: 'Vegetarian BBQ',
              desc: 'Plant-Based Delights with Smoky BBQ Flavor',
              img: '/food3.png'
            }
          ].map((item, idx) => (
            <div key={idx} className='flex items-center gap-4'>
              <div className='flex-1'>
                <h4 className='text-sm text-gray-400'>{item.title}</h4>
                <h3 className='text-white font-semibold leading-snug'>
                  {item.desc}
                </h3>
                <span className='text-sm text-gray-300 underline mt-1 inline-block'>
                  See More
                </span>
              </div>
              <img
                src={item.img}
                alt={item.title}
                className='w-20 h-16 rounded-lg object-cover'
              />
            </div>
          ))}

          <button className='mt-4 bg-white text-black font-semibold py-2 rounded-full hover:bg-gray-200 transition'>
            Book a Table
          </button>
        </div>
      </section>
      <section className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[80vh] bg-black px-6 sm:px-10 lg:px-20 text-white py-10'>
        {/* Left col */}
        <div className='relative flex justify-center lg:justify-start'>
          {/* Main Image */}
          <img
            className='w-64 sm:w-80 lg:w-[25vw] h-64 sm:h-80 lg:h-[79vh] rounded-full object-cover shadow-lg'
            src='/dining.png'
            alt='Dining'
          />

          {/* Small Overlapping Image */}
          <img
            src='/people.png'
            className='
        absolute 
        left-1/2 lg:left-0 
        top-2/3 lg:top-1/2 
        -translate-x-1/2 lg:-translate-x-1/2 
        -translate-y-1/2
        w-28 sm:w-32 h-28 sm:h-32
        rounded-full 
        border-[4px] border-amber-300 
        shadow-xl 
        object-cover 
        bg-white
      '
            alt='People'
          />
        </div>

        {/* Right col */}
        <div className='text-center lg:text-left'>
          <h2 className='text-3xl sm:text-4xl lg:text-6xl font-bold h2'>
            Our Commitment to <br />
            <span className='bg-gradient-to-r from-[#b88c5a] to-[#d28b69] bg-clip-text text-transparent'>
              authenticity & excellence
            </span>
          </h2>

          <p className='mt-6 text-lg sm:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0'>
            Lorem ipsum dolor sit, <b>amet consectetur</b> adipisicing elit.
            Aliquam odit voluptas laborum incidunt, dignissimos molestiae
            pariatur fugiat veniam <b>nostrum ea sunt</b> laudantium sed velit
            possimus, atque, quasi ab dicta assumenda!
          </p>

          <h3 className='text-2xl sm:text-3xl lg:text-4xl mt-10'>
            What do you need?
          </h3>
          <ul className='list-disc list-inside mt-3 space-y-1 text-lg sm:text-xl text-gray-300'>
            <li>Flavorful House Sauces</li>
            <li>Perfect Side Pairings</li>
            <li>Unique Gourmet Toppings</li>
          </ul>

          <p className='max-w-lg mx-auto lg:mx-0 text-lg sm:text-xl text-gray-300 mt-3'>
            We prioritize quality by using only the finest, fresh ingredients in
            our burgers. Each component matters.
          </p>

          <button className='mt-6 cursor-pointer hover:bg-white font-semibold hover:text-black text-lg sm:text-xl border px-6 py-3 rounded-full border-white transition'>
            Book A Table
          </button>
        </div>
      </section>

      <section className='bg-black text-white p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10'>
        {/* Left Big Card */}
        <div className='bg-[#111] rounded-2xl p-4 sm:p-6 flex flex-col'>
          <div className='relative'>
            <img
              src='/chicken.png'
              alt='Dry-Aged Tomahawk Steak'
              className='rounded-2xl object-cover w-full h-[250px] sm:h-[300px] md:h-[350px]'
            />
            <span className='absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/60 text-[10px] sm:text-xs px-2 py-1 rounded-full border border-gray-500'>
              450g Dry
            </span>
          </div>
          <h2 className='text-xl sm:text-2xl font-semibold mt-4'>
            Dry-Aged Tomahawk Steak
          </h2>
          <div className='flex flex-wrap gap-2 mt-3'>
            <span className='bg-black border border-gray-600 px-3 py-1 rounded-full text-xs sm:text-sm'>
              Garlic - 10g
            </span>
            <span className='bg-black border border-gray-600 px-3 py-1 rounded-full text-xs sm:text-sm'>
              Rosemary - 3g
            </span>
            <span className='bg-black border border-gray-600 px-3 py-1 rounded-full text-xs sm:text-sm'>
              Olive Oil - 15ml
            </span>
          </div>
          <p className='text-gray-400 mt-4 text-sm sm:text-base leading-relaxed'>
            Our Dry-Aged Tomahawk Steak is a masterpiece for steak connoisseurs,
            featuring a 45-day dry-aged, bone-in cut that amplifies its rich,
            deep flavors. This 450g premium steak is expertly seared to
            perfection.
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mt-6'>
            <div className='flex items-center gap-3'>
              <button className='bg-[#222] w-8 h-8 flex items-center justify-center rounded-full'>
                -
              </button>
              <span>0</span>
              <button className='bg-[#222] w-8 h-8 flex items-center justify-center rounded-full'>
                +
              </button>
            </div>
            <div className='flex items-center gap-4'>
              <span className='text-lg sm:text-xl font-semibold'>$250</span>
              <button className='bg-[#c49a6c] hover:bg-[#b48857] px-3 sm:px-4 py-2 rounded-lg text-black font-medium'>
                Add To Cart
              </button>
            </div>
          </div>
        </div>

        {/* Right Small Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {[
            {
              img: '/chicken1.png.png',
              title: 'Black Porterhouse',
              price: '$50',
              desc: 'Combining the tenderness of a filet and the rich flavor of a strip steak 400g cut.'
            },
            {
              img: '/cake.png',
              title: 'Classic Opera Cake',
              price: '$60',
              desc: 'Almond sponge cake soaked in coffee syrup, layered with coffee buttercream.'
            },
            {
              img: '/toba.png',
              title: 'Kobe Beef Steak',
              price: '$80',
              desc: 'Indulge in the pinnacle of luxury with our Kobe Beef Steak, a 250g cut of the finest.'
            },
            {
              img: '/filet.png.png',
              title: 'Filet Mignon',
              price: '$90',
              desc: 'The Filet Mignon is the epitome of elegance and tenderness, a 200g cut of prime.'
            }
          ].map((item, i) => (
            <div key={i} className='bg-[#111] rounded-2xl p-4'>
              <div className='relative'>
                <img
                  src={item.img}
                  alt={item.title}
                  className='rounded-xl w-full h-[150px] sm:h-[180px] object-cover'
                />
                <span className='absolute top-3 right-3 bg-black/60 text-[10px] sm:text-xs px-2 py-1 rounded-full border border-gray-500'>
                  450g Dry
                </span>
              </div>
              <h3 className='mt-3 font-semibold'>{item.title}</h3>
              <p className='text-gray-400 text-sm mt-1'>{item.desc}</p>
              <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mt-4'>
                <div className='flex items-center gap-3'>
                  <button className='bg-[#222] w-8 h-8 flex items-center justify-center rounded-full'>
                    -
                  </button>
                  <span>0</span>
                  <button className='bg-[#222] w-8 h-8 flex items-center justify-center rounded-full'>
                    +
                  </button>
                </div>
                <div className='flex items-center gap-3'>
                  <span className='font-semibold'>{item.price}</span>
                  <button className='bg-[#c49a6c] hover:bg-[#b48857] px-3 py-1 rounded-lg text-black font-medium'>
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className='bg-black text-white py-16 px-8'>
        <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12'>
          {/* Left Text Content */}
          <div>
            <h2 className='text-4xl font-bold leading-snug h2'>
              Moments of Perfection,
              <br /> Shared by You
            </h2>
            <p className='text-gray-400 mt-4 leading-relaxed'>
              At our restaurant, every dining experience is crafted to leave a
              lasting impression, and we are honored to share the stories of
              those who have savored our culinary artistry.
            </p>
            <button className='mt-6 bg-[#c49a6c] hover:bg-[#b48857] text-black font-medium px-5 py-2 rounded-full'>
              Read Full Review
            </button>
          </div>

          {/* Right Testimonials */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
            {/* Testimonial 1 */}
            <div className='bg-[#111] rounded-2xl p-6 relative'>
              <span className='text-[#c49a6c] text-5xl absolute top-4 left-4'>
                “
              </span>
              <p className='mt-8 text-gray-200'>
                An unforgettable dining experience! Every dish was a masterpiece
                impeccable.
              </p>
              <div className='flex items-center gap-3 mt-6'>
                <img
                  src='/prf.png'
                  alt='Irene Rieny'
                  className='w-10 h-10 rounded-full object-cover'
                />
                <div>
                  <p className='font-semibold'>Irene Rieny</p>
                  <p className='text-gray-400 text-sm'>
                    Luxury Travel Consultant
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className='bg-[#111] rounded-2xl p-6 relative'>
              <span className='text-[#c49a6c] text-5xl absolute top-4 left-4'>
                “
              </span>
              <p className='mt-8 text-gray-200'>
                The attention to detail and flavor was beyond compare. I can’t
                wait
              </p>
              <div className='flex items-center gap-3 mt-6'>
                <img
                  src='/prf1.png.png'
                  alt='Emily Dolcen'
                  className='w-10 h-10 rounded-full object-cover'
                />
                <div>
                  <p className='font-semibold'>Emily Dolcen</p>
                  <p className='text-gray-400 text-sm'>Food Blogger</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='relative py-24 px-6 bg-gradient-to-r from-purple-900 via-black to-purple-900 overflow-hidden'>
        <div className='absolute -top-20 -left-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse'></div>
        <div className='absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-ping'></div>

        {/* Overlay */}
        <div className='absolute inset-0 bg-black/60 backdrop-blur-sm'></div>

        <div className='relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 bg-black/50 backdrop-blur-md rounded-3xl p-12 text-white shadow-2xl animate-fadeIn'>
          {/* Left Section */}
          <div className='animate-slideInLeft'>
            <h2 className='text-4xl font-extrabold mb-4 tracking-wide h2'>
              Secure Your Spot
            </h2>
            <p className='text-gray-300 mb-6 text-lg'>
              Welcome to Our Reservation Page
            </p>

            <ul className='space-y-3 mb-8'>
              <li className='flex items-center gap-3'>
                <span className='w-6 h-6 border border-white rounded-full flex items-center justify-center text-green-400'>
                  ✔
                </span>
                Delighted to Serve
              </li>
              <li className='flex items-center gap-3'>
                <span className='w-6 h-6 border border-white rounded-full flex items-center justify-center text-green-400'>
                  ✔
                </span>
                Exceptional Dining Experience
              </li>
            </ul>

            <h3 className='text-2xl font-semibold mb-4'>Make a Reservation</h3>
            <p className='text-gray-300 mb-4'>Personalize Your Experience</p>

            <ul className='space-y-3 mb-6'>
              <li className='flex items-center gap-3'>
                <span className='w-6 h-6 border border-white rounded-full flex items-center justify-center text-green-400'>
                  ✔
                </span>
                Select Your Date
              </li>
              <li className='flex items-center gap-3'>
                <span className='w-6 h-6 border border-white rounded-full flex items-center justify-center text-green-400'>
                  ✔
                </span>
                Choose Your Time
              </li>
            </ul>

            <p className='text-gray-400'>
              Experience the convenience of securing your dining experience with
              our easy-to-use reservation system.
            </p>
          </div>

          {/* Right Section */}
          <div className='animate-slideInRight'>
            <h2 className='text-4xl font-extrabold mb-4 tracking-wide font-1'>
              Book Your Table
            </h2>
            <p className='text-gray-300 mb-6 text-lg'>
              Secure your place at our restaurant and prepare for an
              unforgettable dining experience.
            </p>

            <form className='space-y-5'>
              <input
                type='text'
                placeholder='Your Name'
                className='w-full bg-transparent border-b-2 border-gray-500 pb-2 focus:outline-none focus:border-purple-500 transition'
              />
              <input
                type='email'
                placeholder='Your Email'
                className='w-full bg-transparent border-b-2 border-gray-500 pb-2 focus:outline-none focus:border-purple-500 transition'
              />
              <input
                type='tel'
                placeholder='Phone Number'
                className='w-full bg-transparent border-b-2 border-gray-500 pb-2 focus:outline-none focus:border-purple-500 transition'
              />

              <div className='grid grid-cols-2 gap-4'>
                <input
                  type='date'
                  className='bg-transparent border-b-2 border-gray-500 pb-2 focus:outline-none focus:border-purple-500 transition'
                />
                <input
                  type='time'
                  className='bg-transparent border-b-2 border-gray-500 pb-2 focus:outline-none focus:border-purple-500 transition'
                />
              </div>

              <button
                type='submit'
                className='mt-4 bg-purple-600 hover:bg-purple-800 px-8 py-3 rounded-full font-semibold transition transform hover:scale-105 shadow-lg'
              >
                Confirm Your Reservation
              </button>
            </form>
          </div>
        </div>

        {/* Tailwind custom animations */}
        <style jsx>{`
          @keyframes fadeIn {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-in-out forwards;
          }
          @keyframes slideInLeft {
            0% {
              opacity: 0;
              transform: translateX(-50px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .animate-slideInLeft {
            animation: slideInLeft 1s ease-in-out forwards;
          }
          @keyframes slideInRight {
            0% {
              opacity: 0;
              transform: translateX(50px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .animate-slideInRight {
            animation: slideInRight 1s ease-in-out forwards;
          }
        `}</style>
      </section>
      <footer className='bg-black text-white py-12 px-6'>
        <div className='max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-start'>
          {/* Brand & Links */}
          <div>
            <h2 className='text-3xl font-serif mb-6 cursor-pointer hover:opacity-80 transition h2'>
              Savor Luxe ↗
            </h2>
            <nav className='flex flex-col space-y-3 text-gray-300'>
              <a href='#' className='hover:text-white transition'>
                About
              </a>
              <a href='#' className='hover:text-white transition'>
                Exclusive
              </a>
              <a href='#' className='hover:text-white transition'>
                Gallery
              </a>
              <a href='#' className='hover:text-white transition'>
                Menu
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className='space-y-6'>
            <div>
              <p className='text-gray-400'>Contact Us</p>
              <p className='text-lg mt-1'>(+1 891 989-119)9</p>
            </div>
            <div>
              <p className='text-gray-400'>Email</p>
              <p className='mt-1'>savor@gmail.com</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <p className='text-gray-400'>Mo—Fr</p>
            <p className='mt-1'>9am — 6pm</p>
          </div>
        </div>

        {/* Bottom Button */}
        <div className='mt-16 flex justify-center'>
          <a
            href='#'
            className='flex items-center justify-between bg-neutral-900 px-8 py-5 rounded-xl w-full max-w-lg hover:bg-neutral-800 transition'
          >
            <div>
              <p className='text-lg font-medium'>Explore</p>
              <p className='text-gray-400'>our success</p>
            </div>
            <span className='text-2xl'>↗</span>
          </a>
        </div>

        <p
          className='text-white py-6 text-center mt-4
        '
        >
          © 2025 <b>Syeda Kiswa</b>. All Rights Reserved. Proudly{' '}
          <b>Designed & Developed</b> by <b>Syeda Kiswa</b>.
        </p>
      </footer>
    </>
  )
}

export default Home
