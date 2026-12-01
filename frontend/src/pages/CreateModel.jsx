import { useState } from "react";
import { apiRequest } from "../services/api";

export default function CreateModel() {
    const initialForm = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phoneNo: "",
        addressLine1: "",
        addressLine2: "",
        zip: "",
        city: "",
        country: "",
        birthDate: "",
        nationality: "",
        height: "",
        shoeSize: "",
        hairColor: "",
        eyeColor: "",
        comments: ""
    };

    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        try {
            await apiRequest("/Models", "POST", {
                ...form,
                birthDate: form.birthDate + "T00:00:00"
            });

            setMessage("Model created successfully!");
            setForm(initialForm);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h1>Create Model</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>First name</label>
                    <input
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Last name</label>
                    <input
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Phone number</label>
                    <input
                        name="phoneNo"
                        value={form.phoneNo}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Address</label>
                    <input
                        name="addressLine1"
                        value={form.addressLine1}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Zip</label>
                    <input
                        name="zip"
                        value={form.zip}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>City</label>
                    <input
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Country</label>
                    <input
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Birth date</label>
                    <input
                        type="date"
                        name="birthDate"
                        value={form.birthDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Nationality</label>
                    <input
                        name="nationality"
                        value={form.nationality}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Height (cm)</label>
                    <input
                        type="number"
                        name="height"
                        value={form.height}
                        onChange={handleChange}
                        min="1"
                        required
                    />
                </div>

                <div>
                    <label>Shoe size</label>
                    <input
                        type="number"
                        name="shoeSize"
                        value={form.shoeSize}
                        onChange={handleChange}
                        min="1"
                        required
                    />
                </div>

                <div>
                    <label>Hair color</label>
                    <input
                        name="hairColor"
                        value={form.hairColor}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Eye color</label>
                    <input
                        name="eyeColor"
                        value={form.eyeColor}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Comments</label>
                    <textarea
                        name="comments"
                        value={form.comments}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">
                    Create Model
                </button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}