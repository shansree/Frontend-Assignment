import HeaderBanner from "@/components/Banner";
import Image from "next/image";
import './globals.css'
import Slider from "@/components/carousel";

export default function Home() {
  return (
   <>
   <HeaderBanner/>
   <Slider/>
   </>
  );
}
