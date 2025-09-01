import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import "../styles/Articles.css"

const Articles: React.FC = () => {
    return (
        <div className="articles">
            <div className="articles-title">Каталог статей <span>:</span></div>
            <div className='articles-container'>
                <div className="articles-block">
                    <div className="articles-img"></div>
                    <div className="articles-text-block">
                        <div className="articles-text-block-date">10.06.2025</div>
                        <div className="articles-text-block-title">Тема</div>
                        <div className="articles-text-block-text">
                            Описание, описание, краткое, описание, описание, краткое описание, краткое
                        </div>
                        <div className="articles-text-block-btn"><Link href="/">Читать</Link></div>
                    </div>
                </div>
                <div className="articles-block">
                    <div className="articles-img"></div>
                    <div className="articles-text-block">
                        <div className="articles-text-block-date">10.06.2025</div>
                        <div className="articles-text-block-title">Тема</div>
                        <div className="articles-text-block-text">
                            Описание, описание, краткое, описание, описание, краткое описание, краткое
                        </div>
                        <div className="articles-text-block-btn"><Link href="/">Читать</Link></div>
                    </div>
                </div>
                <div className="articles-block">
                    <div className="articles-img"></div>
                    <div className="articles-text-block">
                        <div className="articles-text-block-date">10.06.2025</div>
                        <div className="articles-text-block-title">Тема</div>
                        <div className="articles-text-block-text">
                            Описание, описание, краткое, описание, описание, краткое описание, краткое
                        </div>
                        <div className="articles-text-block-btn"><Link href="/">Читать</Link></div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Articles;