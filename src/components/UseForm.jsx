import React from "react";
import { useForm } from "react-hook-form";

const RegistrationForm = () => {
    const {register,handleSubmit,formState: { errors }} = useForm();

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        alert("Form submitted successfully!");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* Name Field */}
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                />
                {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
            </div>

            {/* Email Field */}
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                            message: "Invalid email address",
                        },
                    })}
                />
                {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
            </div>

            {/* Password Field */}
            <div>
                <label>Password:</label>
                <input
                    type="password"
                    {...register("password", {
                        required: "Password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters long",
                        },
                        pattern: {
                            value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                            message: "Password must include at least one letter and one number",
                        },
                    })}
                />
                {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
            </div>

            {/* Age Field */}
            <div>
                <label>Age:</label>
                <input
                    type="number"
                    {...register("age", {
                        required: "Age is required",
                        min: {
                            value: 18,
                            message: "You must be at least 18 years old",
                        },
                        max: {
                            value: 100,
                            message: "Age must be below 100",
                        },
                    })}
                />
                {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
            </div>

            {/* Gender Field */}
            <div>
                <label>Gender:</label>
                <select
                    {...register("gender", { required: "Please select your gender" })}
                >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                {errors.gender && <p style={{ color: "red" }}>{errors.gender.message}</p>}
            </div>

            {/* Terms and Conditions Checkbox */}
            <div>
                <label>
                    <input
                        type="checkbox"
                        {...register("terms", { required: "You must accept the terms" })}
                    />
                    I accept the terms and conditions
                </label>
                {errors.terms && <p style={{ color: "red" }}>{errors.terms.message}</p>}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
};

export default RegistrationForm;
