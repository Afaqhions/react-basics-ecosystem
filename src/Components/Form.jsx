import React, { useState } from "react";

function Form() {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: ""
    });

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    function handleSubmit() {
        console.log("Form Submitted:", formData);
    }

    return (
        <>
            <form>
                <label>Name:</label><br />
                <input 
                    name="name" 
                    type="text" 
                    value={formData.name}
                    onChange={handleChange}
                /><br />

                <label>Age:</label><br />
                <input 
                    name="age" 
                    type="number" 
                    value={formData.age}
                    onChange={handleChange}
                /><br />

                <label>Male:</label>
                <input 
                    type="radio" 
                    name="gender" 
                    value="male"
                    checked={formData.gender === "male"}
                    onChange={handleChange}
                /><br />

                <label>Female:</label>
                <input 
                    type="radio" 
                    name="gender" 
                    value="female"
                    checked={formData.gender === "female"}
                    onChange={handleChange}
                /><br /><br />

                <button type="button" onClick={handleSubmit}>Submit</button>
            </form>
        </>
    );
}

export default Form;
