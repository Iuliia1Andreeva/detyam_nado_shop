import Image from "next/image";
import Header from "@/components/Header"
import MainSlider from "@/components/MainSlider";
import Footer from "@/components/Footer";
import PopularCategories from "@/components/PopularCategories";
import PreFooter from "@/components/PreFooter";
import Articles from "@/components/Articles";
import '../styles/Header.css'
import '../styles/Footer.css';
import "../styles/Search.css";
import "../styles/Articles.css"

export default function Home() {
  return (
    <>
      <Header/>
      <MainSlider/>
      <PopularCategories/>
      <Articles/>
      <PreFooter/>
      <Footer/>
    </>
  );
}
