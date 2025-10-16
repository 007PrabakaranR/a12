"use client"

import { createContext, useContext } from "react";

type Theme = {
  colors: {
  primary : string,
  secoundary :string
  }
}

const myTheme : Theme = {
  colors :{
  primary : '#007bff',
  secoundary : "#6c757d"
  }
}

const ContaxtProvider = createContext<Theme>(myTheme)



export default function DemoLayout({children}: {children: React.ReactNode}) {
    return (
        <ContaxtProvider value={myTheme}>
            {children}
        </ContaxtProvider>
    );
}

export const useThe = ()=>useContext(ContaxtProvider)