const AboutPage = () => {
  return (
    <section>
      <h1 className='flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center text-4xl font-bold leading-none tracking-wide sm:text-6xl'>
        Fragment
        <span className='bg-primary py-2 px-4 rounded-lg tracking-widest text-white'>
          Store
        </span>
      </h1>
      <p className='mt-6 text-lg tracking-wide leading-8 max-w-2xl mx-auto text-muted-foreground'>
        Welcome to our store! We’re an online marketplace built to make shopping simple, enjoyable, 
        and reliable. Our mission is to bring you a wide variety of quality products at fair prices, 
        all from the comfort of your home. Whether you’re looking for everyday essentials, 
        stylish home décor, or the latest trends, we’re here to help you find what you need with 
        just a few clicks. With a focus on customer satisfaction, fast delivery, and secure shopping,
         we aim to create an experience that keeps you coming back.
      </p>
    </section>
  )
}

export default AboutPage