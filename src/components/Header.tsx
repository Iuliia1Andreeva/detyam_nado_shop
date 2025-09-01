'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SearchApi from './Search'
import '../styles/Header.css'

import logo from '../assets/icons/logo.svg'
import games from '../assets/icons/games.svg'
import trends from '../assets/icons/trends.svg'
import merch from '../assets/icons/merch.svg'
import discount from '../assets/icons/discounts.svg'
import profile from '../assets/icons/profile.svg'
import likes from '../assets/icons/likes.svg'
import cart from '../assets/icons/cart.svg'

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="main-header">
        <div className="icon">
          <Image src={logo} alt="Логотип" />
        </div>
        <div className="search">
          <SearchApi />
        </div>
        <div className="menu">
          <Link href="/profile" passHref>
            <div className="profile">
              <div className="profile-icon">
                <Image src={profile} alt="иконка профиля" />
              </div>
              <div className="profile-title">Профиль</div>
            </div>
          </Link>
          <Link href="/likes" passHref>
            <div className="likes">
              <div className="likes-icon">
                <Image src={likes} alt="иконка понравившихся товаров" />
              </div>
              <div className="likes-title">Нравится</div>
            </div>
          </Link>
          <Link href="/cart" passHref>
            <div className="cart">
              <div className="cart-icon">
                <Image src={cart} alt="иконка корзины с товарамиы" />
              </div>
              <div className="cart-title">0 p.</div>
            </div>
          </Link>
        </div>
      </div>
      <div className="categories-header">
        <Link href="/games" passHref>
          <div className="category-game">
            <div className="game-icon">
              <Image src={games} alt="иконка категории Игры" />
            </div>
            <div className="game-title">Игры</div>
          </div>
        </Link>
        <Link href="/trends" passHref>
          <div className="category-trends">
            <div className="trends-icon">
              <Image src={trends} alt="иконка категории Тренды" />
            </div>
            <div className="trends-title">Тренды</div>
          </div>
        </Link>
        <Link href="/merch" passHref>
          <div className="category-merch">
            <div className="merch-icon">
              <Image src={merch} alt="иконка категории Мерч" />
            </div>
            <div className="merch-title">Мерч</div>
          </div>
        </Link>
        <Link href="/discount" passHref>
          <div className="category-discount">
            <div className="discount-icon">
              <Image src={discount} alt="иконка категории Акции" />
            </div>
            <div className="discount-title">Акции</div>
          </div>
        </Link>
      </div>
    </header>
  )
}

export default Header
