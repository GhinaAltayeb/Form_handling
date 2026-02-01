import { useForm } from '@/context/FormContext'
import React from 'react'

function SummaryPage() {
    const {formData} = useForm()
    return (
        <div className='content summary flex flex-col gap-y-3 px-20 py-5'>
            <h1 className='text-dark-gray text-medium'>Summary Page</h1>
            <h4>Name: <span>{formData.name}</span></h4>
            <h4>Title: <span>{formData.title}</span></h4>
            <h4>Message: <span>{formData.message}</span></h4>
            <h4>Color: <span>{formData.color}</span></h4>
            <h4>Option: <span>{formData.option}</span></h4>
            <h4>Country: <span>{formData.country}</span></h4>
            <h4>Date: <span>{formData.date}</span></h4>
        </div>
    )
}

export default SummaryPage