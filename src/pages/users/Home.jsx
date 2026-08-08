import UserNavBar from "../../components/UserNavBar";
import "../../assets/css/navStyling.css";
import Card from "../../components/Card";
import video from "../../assets/videos/video.mp4";
import ProductsCarousel from "../../components/ProductsCarousel";
import Footer from "../../components/Footer";


const Home = () => {
    const cards = [
        {
            imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWjvW0zx5lhit8HUspGuLQe7LUXURZsbjAei18Taw4wQ&s=10",
            title: "Casual T-Shirt",
            description: "Soft cotton tee perfect for everyday wear."
        },
        {
            imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSLMsoEVzlS8dJwqqeieexKJj9IS5zSTcEvkgsUXLmuA&s=10",
            title: "Digital Camera",
            description: "High-resolution camera ideal for photography enthusiasts."
        },
        {
            imgSrc: "https://www.gstatic.com/marketing-cms/assets/images/12/35/29020a6a4ea59a19555c9abdba7f/unfold-extraordinary.webp",
            title: "Smartphone",
            description: "Latest smartphone with sleek design and powerful features."
        },
        {
            imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCoh2FQL0sidEZJiPfy_xOaURqjV7uYuaVj05rFmm0fIdYVNS75-VdBjg&s=10",
            title: "Shipping Supplies",
            description: "Durable packaging materials for safe delivery."
        },
        {
            imgSrc: "https://t3.ftcdn.net/jpg/03/15/73/06/360_F_315730695_1aayOAhVBXunK0Gj5hqJM7ziwhxqrNIj.jpg",
            title: "Fashion Accessories",
            description: "Stylish clothing and accessories for modern looks."
        },
        {
            imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsE8Y1_eqo37gExLzGP5tp5AW09300URakDCfNgoruI8sauk9yIC3Y78s&s=10",
            title: "Men’s Suit Jacket",
            description: "Elegant navy blue blazer for formal occasions."
        }
    ];

    return (
        <div>
            <UserNavBar />
            <main>
                <section className="video-section">
                    <h1 id="title">Welcome to ThinkMart</h1>
                    <video
                        src={video}
                        autoPlay
                        muted
                        loop
                        controls
                        style={{ width: "100%", height: "auto" }}
                    >
                        Your browser does not support the video tag.
                    </video>

                </section>


                {/* Flex Cards Section */}
                <section className="cards-flex">
                    {cards.map((card, index) => (
                        <Card
                            key={index}
                            imgSrc={card.imgSrc}
                            title={card.title}
                            description={card.description}
                        />
                    ))}
                </section>
                <section className="cards-flexs">
                    <h3>Your Intrests</h3>
                    <ProductsCarousel />
                </section>



            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default Home;
