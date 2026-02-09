
import React, { useState } from 'react'
import * as Yup from "yup";

function FormWithYup() {

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        age: "",
        gender: "",
        interests: [],
        birthDate: "",
    })

    const [errors, setErrors] = useState({});

    const validationSchema = Yup.object({
        firstName: Yup.string().required("First Name is required"),
        lastName: Yup.string().required("lastName Name is required"),
        email: Yup.string().required("Email is required").email("Invalid email format"),
        phoneNumber: Yup.string().matches(/^\d{10}$/, "Phone Number must be 10 digits").required(),
        password: Yup.string().required("Password is required")
            .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one symbol")
            .matches(/[0-9]/, "Password must contain at least one number")
            .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
            .matches(/[a-z]/, "Password must contain at least one lowercase letter"),
        confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Password must match").required("Confirm Pasword is required"),
        age: Yup.number().typeError("Age must be number").min(18, "You must be atleast 18 years old").max(100, "You can not be older than 100 years"),
        interests: Yup.array().min(1, "Select atleast one interest").required("Select atleast one interest"),
        birthDate: Yup.date().required("Date of birth is required")
    })
    const nonParsed = {
        firstName: "Piyush",
        lastName: "Agarwal",
        email: "piyush@example.com",
        phoneNumber: "1231234218",
        password: "123456Qq*",
        confirmPassword: "123456Qq*",
        age: "18",
        gender: "male",
        interests: ["coding"],
        birthDate: "2024-02-12",
    };

    const parsedUser = validationSchema.cast(nonParsed);

    console.log(nonParsed, parsedUser);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    }

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        let updatedInterests = [...formData.interests]
        if (checked) {
            updatedInterests.push(name);
        }
        else {
            updatedInterests = updatedInterests.filter((interest) =>
                interest !== name
            )
        }
        setFormData({ ...formData, interests: updatedInterests })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await validationSchema.validate(formData, { abortEarly: false })
            console.log("Form is submitted", formData)
        }
        catch (error) {
            const newErrors = {}
            error.inner.forEach((err) => {
                newErrors[err.path] = err.message;
            })
            setErrors(newErrors);
        }

    }
    return (
            <>
        <div>
            <form onSubmit={handleSubmit} className='form'>
                <div>
                    <label htmlFor="">First Name</label>
                    <input onChange={handleChange} type="text" name='firstName' value={formData.firstName} placeholder='Enter your first Name' />
                    {errors.firstName && <div className='error'>{errors.firstName}</div>}
                </div>
                <div>
                    <label htmlFor="">Last Name</label>
                    <input onChange={handleChange} type="text" name='lastName' value={formData.lastName} placeholder='Enter your last Name' />
                    {errors.lastName && <div className="error">{errors.lastName}</div>}
                </div>
                <div>
                    <label htmlFor="">Email</label>
                    <input onChange={handleChange} type="email" name='email' value={formData.email} placeholder='Enter your email' />
                    {errors.email && <div className="error">{errors.email}</div>}

                </div>
                <div>
                    <label htmlFor="">phone Number</label>
                    <input onChange={handleChange} type="text" name='phoneNumber' value={formData.phoneNumber} placeholder='Enter your phone Number' />
                    {errors.phoneNumber && (
                        <div className="error">{errors.phoneNumber}</div>
                    )}
                </div>
                <div>
                    <label htmlFor="">Password</label>
                    <input onChange={handleChange} type="password" name='password' value={formData.password} placeholder='Enter your password Number' />
                    {errors.password && <div className="error">{errors.password}</div>}

                </div>
                <div>
                    <label htmlFor="">Confirm Password</label>
                    <input onChange={handleChange} type="password" name='confirmPassword' value={formData.confirmPassword} placeholder='Confirm your password Number' />
                    {errors.confirmPassword && (
                        <div className="error">{errors.confirmPassword}</div>
                    )}
                </div>

                <div>
                    <label htmlFor="">Age</label>
                    <input onChange={handleChange} type="number" name='age' value={formData.age} placeholder='Enter Your Age' />
                    {errors.age && <div className="error">{errors.age}</div>}

                </div>
                <div>
                    <select onChange={handleChange} name="gender" id="" value={formData.gender}>
                        <option value="">Select Gender </option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                    {errors.gender && <div className="error">{errors.gender}</div>}

                </div>
                <div>
                    <label htmlFor="">
                        <input onChange={handleCheckboxChange} type="checkbox" name='coding' checked={formData.interests.includes("coding")} />
                        Coding
                    </label>
                    <label htmlFor="">
                        <input onChange={handleCheckboxChange} type="checkbox" name='sports' checked={formData.interests.includes("sports")} />
                        sports
                    </label>
                    <label htmlFor="">
                        <input onChange={handleCheckboxChange} type="checkbox" name='reading' checked={formData.interests.includes("reading")} />
                        reading
                    </label>
                    {errors.interests && <div className="error">{errors.interests}</div>}

                </div>
                <div>
                    <label htmlFor="">Date of Berth</label>
                    <input onChange={handleChange} type="date" name='birthDate' value={formData.birthDate} placeholder='Enter your birthdate' />
                    {errors.birthDate && <div className="error">{errors.birthDate}</div>}

                </div>
                <button type='submit'>Submit</button>
            </form>
        </div>
        </>
    )
}

export default FormWithYup;
