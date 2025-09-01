import React from 'react';
import Link from 'next/link'
import '../styles/PopularCategories.css';
import games from '../assets/icons/categories-games.png';
import trends from '../assets/icons/categories-trends.png';
import merch from '../assets/icons/categories-merch.png';
import Image from 'next/image';

const PopularCategories: React.FC = () => {
    return (
        <div>
        <div className="popular-categories-title">Популярные категории <span>:</span></div>
        <div className="popular-categories">
            <Link href="/games">
                <div className="popular-categories-games">
                    <div className="popular-categories-games-img">
                        <Image src={games} alt="Картинка категории игры"/>
                    </div>
                    <div className="popular-categories-games-text">
                        <h3>Игры</h3>
                        <p>Широкий ассортимент настольных игр, развивающих, готоволомок, компьютерных  для приставок и консолей. <br/> Для всех возрастов и интересов! </p>
                    </div>
                </div>
            </Link>
            <Link href="/trends">
                <div className="popular-categories-trends">
                    <div className="popular-categories-trends-img">
                        <Image src={trends} alt="Картинка категории тренды"/>
                    </div>
                    <div className="popular-categories-trends-text">
                        <h3>Тренды</h3>
                        <p>Популярные товары, подарки о которых мечтают — игровые приставки, роботы, 3д-ручки, электроника, конструкторы, наборы для творчества и многое другое.</p>
                    </div>
                </div>
            </Link>
            <Link href="/merch">
                <div className="popular-categories-merch">
                    <div className="popular-categories-merch-img">
                        <Image src={merch} alt="Картинка категории мерч"/>
                    </div>
                    <div className="popular-categories-merch-text">
                        <h3>Мерч</h3>
                        <p>Одежда, обувь и сувениры с персонажами любимых мультфильмов, героев видеоигр, популярных мемов. Союзмультфильм, Влад А4, Банда умников и многие другие.</p>
                    </div>
                </div>
            </Link>
        </div>
        </div>
        )
    };
export default PopularCategories;