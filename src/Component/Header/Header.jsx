import React from 'react'
import Navbar from '../Navbar/Navbar'
import SearchFrom from '../SearchForm/SearchForm'
import './Header.css'

const Header = () => {
    return (
        <div className='holder'>
            <header className='header'>
                <Navbar />
                <div className='header-content flex flex-c text-center text-white'>
                    <h2 className='header-title text-capitalize'>Find Your Dream Books Here.</h2><br />
                    <p className='header-text fs-10 fw-3'>Welcome to the Book Finder Web Application — your smart and easy way to discover books from around the world. Search millions of titles instantly using our fast and intuitive search engine powered by the OpenLibrary API. Whether you're looking for classic novels, academic textbooks, romance stories, or newly published works, this platform delivers accurate results with book covers, authors, edition details, and publication years. Explore, learn, and enjoy a seamless reading discovery experience designed for book lovers, students, researchers, and curious readers. Start your search now and uncover the perfect book for your next adventure.</p>
                    <SearchFrom />
                </div>

            </header>

        </div>
    )
}

export default Header