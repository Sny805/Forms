import React, { useRef } from 'react'

function Uncontrolled() {

    const usernameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            userName: usernameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value

        }
        console.log("Form Data is", formData)
    }

    return (
        <div>
            <h1>Uncontrolled</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input type="text" ref={usernameRef} />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" ref={emailRef} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" ref={passwordRef} />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Uncontrolled
