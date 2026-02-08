"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import HomePage from "@/components/Home/HomePage";
import KeyUse from "@/components/Home/KeyUse";
import Smokeycursor from "@/components/SmokeyCursor";
import JSECLoader from "@/components/Home/Loader/JSECLoader";
import CreateSecure from "@/components/Home/CreateSecure";
import { motion } from "framer-motion";
import Access from "@/components/Home/HomePages/Access";
import Gateway from "@/components/Home/HomePages/Gateway";
import Product from "@/components/Home/HomePages/Product";
import Management from "@/components/Home/HomePages/Management";
import Sharing from "@/components/Home/HomePages/Sharing";
import Pages from "@/components/Home/CombinePage.jsx/Pages";
import Platform from "@/components/Home/Platform";
import Track from "@/components/Home/Track";
import Trusted from "@/components/Home/Trusted";
import Login from "@/components/Login";



const CoreFeature = dynamic(() => import("../components/Home/CoreFeature"), {
  ssr: false,
});

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <JSECLoader onFinish={() => setLoading(false)} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
        <HomePage/>
        <Login/>
        <KeyUse/>
        <Smokeycursor/>
        
          <CreateSecure />
          <CoreFeature />
          <KeyUse />
           <Access/>
          <Gateway/>
           <Product/>
           <Management/>
           <Sharing/>
           <Pages/>
           <Platform/>
           <Track/>
           <Trusted/>
          
          </motion.div>
        
      )}
    </>
  );
}
