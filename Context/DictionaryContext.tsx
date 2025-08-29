"use client";
// 👆 Required in Next.js App Router: marks this file as a client component (since we use useState & useContext)

import React, { createContext, useState, ReactNode } from "react";

// 1️⃣ Define the shape of the context data
interface DictionaryContextType {
    word: string;
    result: any;
    loading: boolean;
    searchWord: (query: string) => Promise<void>;
}

// 2️⃣ Create the context with undefined as default
export const DictionaryContext = createContext<DictionaryContextType | undefined>(undefined);

// 3️⃣ Define props type for the Provider (children is required)
interface ProviderProps {
    children: ReactNode;
}

const DictionaryProvider: React.FC<ProviderProps> = ({ children }) => {
    const [word, setWord] = useState<string>(""); // current search word
    const [result, setResult] = useState<any>(null); // API response data
    const [loading, setLoading] = useState<boolean>(false); // loading flag

    // function to call the dictionary API
    const searchWord = async (query: string) => {
        setLoading(true); // show loading - FIXED: lowercase 's'
        setWord(query); // remember query

        try {
            const res = await fetch(
                `https://api.dictionaryapi.dev/api/v2/entries/en/${query}`
            );
            const data = await res.json();
            setResult(data); // store the result in this state
        } catch (err) {
            console.error("Error fetching word:", err); // FIXED: added comma
            setResult(null);
        }
        setLoading(false);
    };

    return (
        <DictionaryContext.Provider
            value={{ word, result, loading, searchWord }} // make state + function available
        >
            {children}
        </DictionaryContext.Provider>
    );
}; // FIXED: Added closing brace for the component

export default DictionaryProvider;