import { useForm } from '@/context/FormContext';
import { saveStoredData } from '@/utils/storage';
import React, { useState } from 'react'

function FormPage() {
    const { formData, setFormData } = useForm({
        name: "",
        title: "",
        message: "",
        image: null,
        imagePreview: "",
        video: null,
        videoPreview: "",
        color: "",
        option: [],
        country: "",
        date: "",
    })
    const [loading, setLoading] = useState(false)

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e) => {
        const { name, files } = e.target
        const file = files[0]
        setFormData(prev => ({
            ...prev,
            [name]: file,
            [`${name}Preview`]: URL.createObjectURL(file)
        }))
    }

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target

        setFormData(prev => ({
            ...prev,
            option: checked
                ? [...prev.option, value]
                : prev.option.filter(v => v !== value)
        }))
    }

    const handleFormSubmission = (e) => {
        e.preventDefault()
        setLoading(true)
        saveStoredData(formData)
        setTimeout(() => {
            setLoading(false)
        }, 2000)
    }

    return (
        <div className='content flex flex-col gap-y-3 px-20 py-5'>
            {loading ? (
                <p className="text-center text-large text-dark-gray">Loading...</p>
            ) : (
                <>
                    <button
                        className='btn text-small! self-start'
                        onClick={() => {
                            setFormData({
                                name: "",
                                title: "",
                                message: "",
                                image: null,
                                imagePreview: "",
                                video: null,
                                videoPreview: "",
                                color: "",
                                option: [],
                                country: "",
                                date: "",
                            })
                        }}
                    >
                        Clear Form
                    </button>
                    <div className='grid grid-cols-2 gap-10'>
                        {/* form */}
                        <form className='flex flex-col gap-6' onSubmit={handleFormSubmission}>
                            {/* text inputs */}
                            <div className='grid lg:grid-cols-2 gap-6'>
                                <div className='flex flex-col gap-2.5'>
                                    <label htmlFor="name" >Name:</label>
                                    <input
                                        type="text"
                                        name='name'
                                        id='name'
                                        placeholder='Name'
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className='flex flex-col gap-2.5'>
                                    <label htmlFor="title" >Title:</label>
                                    <input
                                        type="text"
                                        name='title'
                                        id='title'
                                        placeholder='Title'
                                        value={formData.title}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            {/* textarea */}
                            <div className='flex flex-col gap-2.5'>
                                <label htmlFor="message" >Message:</label>
                                <textarea
                                    name="message"
                                    placeholder='Message'
                                    id="message"
                                    className='h-72'
                                    value={formData.message}
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>

                            {/* image */}
                            <div className='flex flex-col gap-2.5'>
                                <label htmlFor="image" >Image:</label>
                                <input
                                    type="file"
                                    name='image'
                                    id='image'
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className='flex flex-col gap-2.5'>
                                <label htmlFor="video" >Video:</label>
                                <input
                                    type="file"
                                    name='video'
                                    id='video'
                                    accept="video/*"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className='flex flex-col gap-2.5'>
                                <label >Color:</label>
                                <div className='flex gap-2'>
                                    <input
                                        type="radio"
                                        name='color'
                                        id='red'
                                        value="red"
                                        checked={formData.color === "red"}
                                        onChange={handleInputChange}
                                    />
                                    <label htmlFor="red" >Red</label>

                                    <input
                                        type="radio"
                                        name='color'
                                        id='green'
                                        value='green'
                                        checked={formData.color === "green"}
                                        onChange={handleInputChange}
                                    />
                                    <label htmlFor="green" >Green</label>

                                    <input
                                        type="radio"
                                        name='color'
                                        id='blue'
                                        value='blue'
                                        checked={formData.color === "blue"}
                                        onChange={handleInputChange}
                                    />
                                    <label htmlFor="blue" >Blue</label>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2.5'>
                                <label >Option:</label>
                                <div className='flex gap-2'>
                                    <input
                                        type="checkbox"
                                        name='option'
                                        id='one'
                                        value="one"
                                        checked={formData.option.includes("one")}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label htmlFor="one" >One</label>

                                    <input
                                        type="checkbox"
                                        name='option'
                                        id='two'
                                        value="two"
                                        checked={formData.option.includes("two")}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label htmlFor="two" >Two</label>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2.5'>
                                <label htmlFor='country' >Country:</label>
                                <select
                                    name="country"
                                    id="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                >
                                    <option value="Syria">Syria</option>
                                    <option value="USA">USA</option>
                                    <option value="UAE">UAE</option>
                                </select>
                            </div>

                            <div className='flex flex-col gap-2.5'>
                                <label htmlFor="date" >Date:</label>
                                <input
                                    type="date"
                                    name='date'
                                    id='date'
                                    value={formData.date}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <button type='submit' className='btn' >
                                Submit
                            </button>
                        </form>

                        {/* Live preview */}
                        <div>
                            <div className="grid grid-cols-2 gap-y-2 text-normal text-dark-gray">
                                <h2>Name: {formData.name}</h2>
                                <h2>Title: {formData.title}</h2>

                                <p className='col-span-2 wrap-break-word'>Message: {formData.message}</p>

                                <p>Color: {formData.color}</p>
                                <p>Option: {formData.option}</p>
                                <p>Country: {formData.country}</p>
                                <p>Date: {formData.date}</p>


                                <div className='col-span-2 flex items-start'>
                                    Image:
                                    {formData.imagePreview && (
                                        <img src={formData.imagePreview} className="size-60" />
                                    )}
                                </div>



                                <div className='col-span-2 flex items-start'>
                                    Video :
                                    {formData.videoPreview && (
                                        <video src={formData.videoPreview} controls className='size-60' />
                                    )}
                                </div>

                            </div>

                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default FormPage