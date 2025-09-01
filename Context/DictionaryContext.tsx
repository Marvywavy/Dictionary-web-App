"use client";

import React, { createContext, useState, ReactNode } from "react";

interface DictionaryContextType {
    word: string;
    result: any;
    loading: boolean;
    searchWord: (query: string) => Promise<void>;
}

export const DictionaryContext = createContext<DictionaryContextType | undefined>(undefined);

interface ProviderProps {
    children: ReactNode;
}

const DictionaryProvider: React.FC<ProviderProps> = ({ children }) => {
    const [word, setWord] = useState<string>(""); 
    const [result, setResult] = useState<any>(null); 
    const [loading, setLoading] = useState<boolean>(false); 

    // function to call the dictionary API
    const searchWord = async (query: string) => {
        setLoading(true); 
        setWord(query); 

        try {
            const res = await fetch(
                `https://api.dictionaryapi.dev/api/v2/entries/en/${query}`
            );
            const data = await res.json();
            setResult(data); 
        } catch (err) {
            console.error("Error fetching word:", err); 
            setResult(null);
        }
        setLoading(false);
    };

    return (
        <DictionaryContext.Provider
            value={{ word, result, loading, searchWord }} 
        >
            {children}
        </DictionaryContext.Provider>
    );
}; 

export default DictionaryProvider;