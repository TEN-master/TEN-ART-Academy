import Button from './Button'
// import wordmark from '/game-art-wordmark.svg';
// import hero from '/game-art-hero.jpg';

function Temp() {
  return (
    <>
      <div className="[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-100px)_calc(100%-24px),calc(100%-120px)_100%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-200px)_calc(100%-24px),calc(100%-220px)_100%,0_100%)] bg-[#262626] flex flex-col justify-center relative max-h-[1200px] min-h-[760px] lg:min-h-[956px]">
        
        <div className="flex items-center text-white flex-col z-10 pt-8 mx-auto w-full max-w-[548px] md:max-w-[760px] max-w-[1280px] px-4 sm:px-6 xl:px-10 pb-[112px]">
          <img src='/images/Game_Art-wordmark.svg'/>
          
          <div className="font-[Urbanist,Arial,sans-serif] font-normal leading-[1.44] text-[18px] tracking-[0.72px] md:text-[22px] md:tracking-[0.88px] xl:text-[24px] xl:tracking-[0.96px] mt-5 text-center">
            <p>
              Gain the right skills, inspiration, and confidence to make an impact
              in the amazing world of Game Art.
            </p>
          </div>
          
         <Button/>
        </div>
        
        <div className="absolute w-full h-full z-[1] overflow-hidden">
          <img
            src='/images/Game_Art-hero-banner.jpg'
            alt="cover image"
            className="object-cover h-full w-full"
            loading="eager"
          />
        </div>
        
        <div className="bg-[linear-gradient(180deg,rgba(28,22,29,.17),rgba(28,22,29,.48)_44.72%,rgba(28,22,29,.92)_73.91%,#1c161d)] absolute w-full h-full z-[2]" />
      </div>
    </>
  );
}


export default Temp;