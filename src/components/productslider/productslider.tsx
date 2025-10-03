
"use client"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from 'embla-carousel-autoplay';
import Image from "next/image";


export default function productslider({images,altcontent}: {images:string[],altcontent:string}) {
    return <>


        <Carousel opts={{

            loop: true,
        }} plugins={[
            Autoplay({
                delay: 2000,
            }),
        ]}>
            <CarouselContent>
                {images.map((img, index) => <CarouselItem key={index}>
                    <Image src={img} className='w-full' alt={altcontent} width={400} height={400} />
                </CarouselItem>)}
            </CarouselContent>
        </Carousel>
    </>

}
