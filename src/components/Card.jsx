const Card = ({ imgSrc, title, description }) => {
    return (
        <div className="card">
            <img src={imgSrc} alt={title} />
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )

}
export default Card;