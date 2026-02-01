import { loadStoredData, saveStoredData } from '@/utils/storage';
import React, { createContext, useEffect, useState } from 'react'
import { useContext } from 'react';

const FormContext = createContext()

export const FormProvider = ({children}) =>{
    const [formData, setFormData] = useState(() => loadStoredData());
    
    useEffect(() => {
        saveStoredData(formData);
    }, []);
    

    return(
        <FormContext.Provider value={{formData , setFormData}}>
            {children}
        </FormContext.Provider>
    )
}

export const useForm = ()=> useContext(FormContext)