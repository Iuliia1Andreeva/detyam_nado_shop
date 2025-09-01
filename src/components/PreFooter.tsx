import React from 'react';
import envelope from "../assets/icons/envelope.svg";
import reviews from "../assets/icons/reviews.svg";
import "../styles/PreFooter.css";
import Image from 'next/image'

const PreFooter: React.FC = () => {
    return(
        <div className="prefooter">
            <div className="prefooter-news">
                <div className="prefooter-news-icon"><Image src={envelope} alt='иконка конверта'/></div>
                <div className="prefooter-news-title">Подписаться на новости</div>
            </div>
            <div className="prefooter-reviews">
                <div className="prefooter-reviews-icon"><Image src={reviews} alt='иконка планшета с отзывами'/></div>
                <div className="prefooter-reviews-title">к отзывам</div>
            </div>
        </div>
    )
};

export default PreFooter;