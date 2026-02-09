import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

function FormikForm() {
    const formik = useFormik({
        initialValues: {
            username: '',
            email: '',
            password: '',
            age: '',
            gender: '',
            terms: false,
        },

        validationSchema: Yup.object({
            username: Yup.string()
                .required('Username is required')
                .min(3, 'Username must be at least 3 characters'),
            email: Yup.string()
                .email('Invalid email address')
                .required('Email is required'),
            password: Yup.string()
                .required('Password is required')
                .min(6, 'Password must be at least 6 characters')
                .matches(
                    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                    'Password must contain at least one letter and one number'
                ),
            age: Yup.number()
                .required('Age is required')
                .min(18, 'You must be at least 18 years old')
                .max(100, 'Age must be below 100'),
            gender: Yup.string().required('Please select your gender'),
            terms: Yup.boolean()
                .oneOf([true], 'You must accept the terms and conditions')
                .required('You must accept the terms and conditions'),
        }),


        onSubmit: (values) => {
            console.log('Form Data:', values);
            alert('Form submitted successfully!');
        },
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            {/* Username Field */}
            <div>
                <label>Username:</label>
                <input
                    type="text"
                    name="username"
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.username && formik.errors.username ? (
                    <p style={{ color: 'red' }}>{formik.errors.username}</p>
                ) : null}
            </div>

            {/* Email Field */}
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email ? (
                    <p style={{ color: 'red' }}>{formik.errors.email}</p>
                ) : null}
            </div>

            {/* Password Field */}
            <div>
                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password ? (
                    <p style={{ color: 'red' }}>{formik.errors.password}</p>
                ) : null}
            </div>

            {/* Age Field */}
            <div>
                <label>Age:</label>
                <input
                    type="number"
                    name="age"
                    value={formik.values.age}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.age && formik.errors.age ? (
                    <p style={{ color: 'red' }}>{formik.errors.age}</p>
                ) : null}
            </div>

            {/* Gender Field */}
            <div>
                <label>Gender:</label>
                <select
                    name="gender"
                    value={formik.values.gender}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                {formik.touched.gender && formik.errors.gender ? (
                    <p style={{ color: 'red' }}>{formik.errors.gender}</p>
                ) : null}
            </div>

            {/* Terms and Conditions */}
            <div>
                <label>
                    <input
                        type="checkbox"
                        name="terms"
                        checked={formik.values.terms}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    I accept the terms and conditions
                </label>
                {formik.touched.terms && formik.errors.terms ? (
                    <p style={{ color: 'red' }}>{formik.errors.terms}</p>
                ) : null}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
}

export default FormikForm;
