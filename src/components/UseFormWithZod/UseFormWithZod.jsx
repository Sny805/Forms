import React from "react";
import "./SimpleForm.css";
import { useForm } from "react-hook-form";
import { zodSchema } from "./zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const UseFormWithZod = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(zodSchema) });
    
    const onSubmit = async (data) => {
        try {
            const response = await fetch("https://api.example.com/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to submit form");
            }

            const result = await response.json();
            console.log("Success:", result);
        } catch (error) {
            console.error("Error:", error.message);
        }
    };


    return (
        <div className="form-container">
            <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
                <h2 className="form-title">Registration Form</h2>

                <div className="form-group">
                    <label>Name</label>
                    <input type="text" placeholder="Name" {...register("name")} />
                    <p className="error">{errors?.name?.message}</p>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="email" {...register("email")} />
                    <p className="error">{errors?.email?.message}</p>
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="password" {...register("password")} placeholder="Password" />
                    <p className="error">{errors.password?.message}</p>
                </div>

                <div className="form-group">
                    <label>Age</label>
                    <input type="number" {...register("age")} placeholder="Age" />
                    <p className="error">{errors.age?.message}</p>
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <div className="inline-group">
                        <label><input type="radio" value="male"  {...register("gender")} /> Male</label>
                        <label><input type="radio" value="female" {...register("gender")} /> Female</label>
                        <p className="error">{errors.gender?.message}</p>
                    </div>
                </div>

                <div className="form-group">
                    <label>Skills</label>
                    <div className="inline-group">
                        <label><input type="checkbox" value="react" {...register("skills")} /> React</label>
                        <label><input type="checkbox" value="node" {...register("skills")} /> Node</label>
                        <label><input type="checkbox" value="next" {...register("skills")} /> Next.js</label>
                    </div>
                    <p className="error">{errors.skills?.message}</p>
                </div>

                <div className="form-group">
                    <label>Country</label>
                    <select {...register("country")}>
                        <option value="">Select Country</option>
                        <option value="india">India</option>
                        <option value="usa">USA</option>
                        <option value="uk">UK</option>
                    </select>
                    <p className="error">{errors.country?.message}</p>
                </div>

                <div className="form-group checkbox">
                    <label>
                        <input type="checkbox" {...register("terms")} /> Accept Terms & Conditions
                    </label>
                    <p className="error">{errors.terms?.message}</p>
                </div>

                <button className="submit-btn" disabled={isSubmitting}>{isSubmitting ? "Submitting" : "Submit"}</button>
            </form>
        </div>
    );
};

export default UseFormWithZod;
