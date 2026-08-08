import { Carousel } from 'react-bootstrap'
import CarouselImages from './CarouselImages'

const ProductsCarousel = () => {
    const images1 = [
        // Handicrafts
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

    ];

    const images2 = [
        // Sarees & Traditional Wear
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330",

    ];

    const images3 = [
        // Jewellery
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a",
        "https://images.unsplash.com/photo-1603974372039-adc49044b6bd",
        "https://images.unsplash.com/photo-1619119069152-a2b331eb392a",

    ];

    const images4 = [
        // Home Decor
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a",
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e",

    ];

    const images5 = [
        // Spices & Food
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        "https://images.unsplash.com/photo-1547592180-85f173990554",
        "https://images.unsplash.com/photo-1512058564366-18510be2db19",
        "https://images.unsplash.com/photo-1601050690597-df0568f70950",

    ];

    const images6 = [
        // Paintings & Art
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
        "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b",
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262",

    ];

    return (
        <Carousel>
            <Carousel.Item>
                <CarouselImages data={images1} />

            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images2} />

            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images3} />

            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images4} />

            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images5} />

            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images6} />

            </Carousel.Item>

        </Carousel>
    )
}

export default ProductsCarousel