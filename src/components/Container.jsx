import React from "react";

const Container = ({ children }) => {
  return <div className="h-screen w-full font-['Manrope',_sans-serif]">
    


<div className="fixed bg-amber-300 h-42 w-42 rounded-full bottom-1/2 left-1/6 transform  filter blur-[100px] opacity-60 -z-50"></div>


    {children}</div>;
};

export default Container;
