import React from 'react';

import error from '../assets/icons/error.png'
import Link from 'next/link';
import Image from 'next/image';
import "../styles/Error.css";

const Error = () => {
    return (
        <div className="error">
            <div className="error-img"><Image src={error} alt='Волк из Ну-погоди сообщающий об ошибке'/></div>
            <div className="error-msg"><b>Страницы по этому адресу нет. <br/> Проверьте адрес или перейдите на главную</b></div>
            <div className="error-container">
                <Link href="/" passHref className="error-btn">
                    На главную
                </Link>
            </div>
        </div>
    );
}

export default Error;