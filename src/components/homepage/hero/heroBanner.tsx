import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Hero1 from "@/assets/hero-1.png";
import Hero2 from "@/assets/hero-2.jpg";
const HeroCarousel = () => {
  const heroImages = [Hero1, Hero2];
  return (
    <Carousel opts={{
      align: "start",
      loop: true,
      
    }} className="bg-gray-200 w-full mt-6 mb-8">
      <CarouselContent>
        {heroImages.map((image, index) => (
          <CarouselItem key={index}>
            <div
              className="bg-cover bg-center bg-no-repeat w-full h-40 lg:h-96"
              style={{ backgroundImage: `url(${image.src})` }}
            ></div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 bg-orange-500! text-white! hover:bg-red-600! cursor-pointer" />
      <CarouselNext className="right-2 bg-orange-500! text-white! hover:bg-red-600! cursor-pointer" />
    </Carousel>
  );
};

export default HeroCarousel;
