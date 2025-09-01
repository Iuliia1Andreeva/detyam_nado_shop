import React from 'react';
import '../styles/Footer.css';
import logo from '../assets/icons/logo.svg';
import phone from '../assets/icons/phone.svg';
import tg from '../assets/icons/tg.svg';
import vk from '../assets/icons/vk.svg';
import mail from '../assets/icons/mail.svg';
import Image from 'next/image';

const Footer:React.FC = () => {
    return (
        <div className="footer-info">
            <div className="footer-info-main">
                <div className="footer-info-main-icon"><Image src={logo} alt="Логотип"/></div>
                <div className="footer-info-main-phone">
                    <a href="tel:+78001234567">
                    <div className="footer-info-main-phone-logo"><Image src={phone} alt="Иконка телефона"/></div>
                    <div className="footer-info-main-phone-number"><b>8 800 123-45-67</b></div>
                    </a>
                </div>
                <div className="footer-info-main-address">119334 г. Москва, ул Вавилова 3,ТЦ Гагаринский, 2 этаж</div>
                <div className="footer-info-main-open-hours"><b>График работы:</b><br/>с 9:00 до 23:00</div>
                <div className="footer-info-main-social">
                    <a href="#"><div className="footer-info-main-social-tg"><Image src={tg} alt="Иконка ведущая на группу в телеграм"/></div></a>
                    <a href="#"><div className="footer-info-main-social-vk"><Image src={vk} alt="Иконка ведущая на группу в соц. сети ВК"/></div></a>
                    <a href="#"><div className="footer-info-main-social-mail"><Image src={mail} alt="Иконка ведущая на новое письмо в магазин"/></div></a>
                </div>
            </div>
            <div className="footer-info-shop">
                <div className="footer-info-shop-title"><b>Интернет-магазин</b></div>
                <div>Политика конфинденциальности</div>
                <div>Пользовательское соглашение</div>
                <div>Публичная оферта</div>
                <div>Согласие на обработку персональных данных</div>
                <div>Политика использования cookies</div>
                <div>Условия доставки и оплаты</div>
                <div>Информация о порядке возврата товара</div>
                <div>Карта сайта</div>
            </div>
            <div className="footer-info-company">
                <div className="footer-info-company-title"><b>Компания</b></div>
                <div>Реквизиты продавца</div>
                <div>Вопросы-ответы</div>
                <div>Вакансии</div>
                <div>Контакты</div>
            </div>
            <div className="footer-info-for-customers">
                <div className="footer-info-for-customers-title"><b>Покупателям</b></div>
                <div>Подарочные карты</div>
                <div>Бонусные карты</div>
                <div>Электронные подарочные сертификаты</div>
                <div>Проверка баланса подарочной карты</div>
            </div>
        </div>
    )
}

export default Footer;