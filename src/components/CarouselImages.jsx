const CarouselImages = (props) => {
    return (
        <div className="d-flex justify-content-center gap-3 flex-wrap">
            {props.data.map((src, index) => (
                <img
                    key={index}
                    src={src}
                    alt={`Product ${index + 1}`}
                    style={{
                        width: "180px",
                        height: "180px",
                        objectFit: "cover",
                    }}
                />
            ))}
        </div>
    );
};

export default CarouselImages;