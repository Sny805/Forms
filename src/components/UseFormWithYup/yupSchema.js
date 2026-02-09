import * as yup from "yup";

export const yupSchema = yup.object({
    name: yup.string().required("Name is required"),
    email: yup.string().required("Email is required").email("Invalid Email"),
    password: yup
        .string()
        .required("Password is required")
        .min(6, "Minimum six characters")
        .matches(/\d/, "Must contain a number"),
    age: yup
        .number()
        .required("Number is required")
        .typeError("Age must be a number")
        .min(18, "Must be 18+")
        .max(100, "Must be below 100"),
    gender: yup.string().required("Gender is required"),
    skills:yup.array().min(1,"Select atleast one skills"),
    terms:yup.boolean().oneOf([true],"Accept terms to continue"),
    country:yup.string().required("Country is required").notOneOf([""],"Please select a country")


})